import assert from 'node:assert/strict';
import { readFileSync, writeFileSync } from 'node:fs';
import { pathToFileURL } from 'node:url';

export const pages = ['index.html', 'about-me/index.html', 'read/index.html'];
const author = 'dvd233';
const api = 'https://api.github.com';
const query = `query($cursor: String) {
  user(login: "dvd233") {
    pullRequests(first: 100, after: $cursor, states: MERGED,
                 orderBy: {field: CREATED_AT, direction: DESC}) {
      totalCount
      pageInfo { hasNextPage endCursor }
      nodes { number title url mergedAt state author { login } repository { nameWithOwner visibility } }
    }
  }
}`;

async function github(path, options = {}) {
  const token = process.env.GH_TOKEN;
  assert(token, 'GH_TOKEN is required');
  const response = await fetch(api + path, {
    ...options, redirect: 'error', signal: AbortSignal.timeout(30000),
    headers: { Authorization: 'Bearer ' + token, 'Content-Type': 'application/json' },
  });
  if (!response.ok) throw new Error('GitHub HTTP ' + response.status);
  return response.json();
}

async function pageAfter(cursor) {
  const result = await github('/graphql', {
    method: 'POST', body: JSON.stringify({ query, variables: { cursor } }),
  });
  assert(!result.errors && result.data?.user?.pullRequests, 'Incomplete GitHub response');
  return result.data.user.pullRequests;
}

function date(value) {
  return new Date(value).toISOString().slice(0, 10);
}

function checkRecord({ repo, number, mergedAt, title, url }) {
  assert(typeof repo === 'string' && /^[\w-]+\/[\w.-]+$/.test(repo) && !/\/\.{1,2}$/.test(repo));
  assert(Number.isSafeInteger(number) && number > 0);
  assert.equal(url, 'https://github.com/' + repo + '/pull/' + number);
  assert(typeof title === 'string' && title.trim() && !/[\r\n\0]/.test(title));
  assert(typeof mergedAt === 'string' && new Date(mergedAt).toISOString().replace('.000Z', 'Z') === mergedAt);
}

export async function collect(read = pageAfter) {
  const rows = [];
  const seen = new Set();
  const cursors = new Set();
  let cursor = null, count;
  do {
    const { totalCount, pageInfo, nodes } = await read(cursor);
    count ??= totalCount;
    assert(Number.isSafeInteger(count) && count > 0 && totalCount === count, 'PR count changed');
    assert(Array.isArray(nodes) && nodes.length === Math.min(100, count - seen.size), 'Incomplete page');
    for (const node of nodes) {
      const { number, title, state, url, mergedAt, repository } = node;
      assert(state === 'MERGED' && node.author?.login === author);
      assert(['PUBLIC', 'PRIVATE', 'INTERNAL'].includes(repository?.visibility));
      const repo = repository.nameWithOwner;
      checkRecord({ repo, number, title, mergedAt, url });
      assert(!seen.has(url.toLowerCase()), 'Duplicate PR');
      seen.add(url.toLowerCase());
      if (repository.visibility === 'PUBLIC' && !repo.toLowerCase().startsWith(author + '/')) {
        rows.push({ repo, number, title: title.trim(), mergedAt, url });
      }
    }
    assert.equal(pageInfo.hasNextPage, seen.size < count, 'Inconsistent pagination');
    cursor = pageInfo.endCursor;
    assert(typeof cursor === 'string' && cursor && !cursors.has(cursor), 'Invalid cursor');
    cursors.add(cursor);
  } while (seen.size < count);
  assert(rows.length, 'No public upstream merges');
  return rows.sort((a, b) => b.mergedAt.localeCompare(a.mergedAt) || a.url.localeCompare(b.url, 'en'));
}

function tally(values) {
  const counts = new Map();
  for (const key of values) counts.set(key, (counts.get(key) ?? 0) + 1);
  return counts;
}

export function compareProfile(markdown, rows) {
  const table = markdown.match(/<!--START_SECTION:oss-footprint-->([\s\S]*?)<!--END_SECTION:oss-footprint-->/)?.[1];
  assert(table, 'Missing profile contribution table');
  const reported = new Map();
  for (const [, repo, n] of table.matchAll(/^\| \[.+?\]\(https:\/\/github\.com\/([\w.-]+\/[\w.-]+)\) \| \d+ \| \d+ \| (\d+) \| \d+ \|$/gm)) {
    if (Number(n)) reported.set(repo.toLowerCase(), Number(n));
  }
  const total = table.match(/Total across \d+ upstream projects\*\* \|  \| \*\*\d+\*\* \| \*\*(\d+)\*\*/)?.[1];
  assert.equal([...reported.values()].reduce((a, b) => a + b, 0), Number(total), 'Incomplete profile table');
  const actual = tally(rows.map(p => p.repo.toLowerCase()));
  for (const [repo, n] of reported) {
    assert((actual.get(repo) ?? 0) >= n, 'GitHub returned fewer merges than the profile for ' + repo);
  }
  return rows.length - Number(total);
}

const escapes = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' };
const unescape = new Map(Object.entries(escapes).map(([key, value]) => [value, key]));

export function snapshot(html) {
  const day = html.match(/<p class="tty-summary">截至 (\d{4}-\d\d-\d\d)，/)?.[1];
  assert(day && date(day) === day, 'Unknown snapshot date');
  const archive = html.match(/<ol id="pulls">([\s\S]*?)<\/ol>/)?.[1];
  assert(archive, 'Missing archive');
  const rows = [];
  for (const row of archive.split('</li>')) {
    if (!row) continue;
    const link = row.match(/^<li><a href="(https:\/\/github\.com\/([\w.-]+\/[\w.-]+)\/pull\/(\d+))"/);
    const mergedAt = row.match(/<time datetime="([^"]+)">/)?.[1];
    const title = row.match(/<span class="pull-title" lang="en">([^<]+)<\/span><\/a>$/)?.[1];
    assert(link && title, 'Unknown archive layout');
    const pr = { repo: link[2], number: Number(link[3]), mergedAt, url: link[1],
      title: title.replace(/&(amp|lt|gt|quot|#39);/g, s => unescape.get(s)) };
    checkRecord(pr);
    rows.push(pr);
  }
  assert(rows.length && new Set(rows.map(pr => pr.url)).size === rows.length);
  return { day, rows };
}

function entry({ repo, number, mergedAt, url, title }) {
  const text = title.replace(/[&<>"']/g, key => escapes[key]);
  return `<li><a href="${url}" target="_blank" rel="noopener noreferrer"><span class="repo">${repo} #${number}</span><time datetime="${mergedAt}">${date(mergedAt)}</time><span class="pull-title" lang="en">${text}</span></a></li>`;
}

function activity(rows) {
  const months = [...tally(rows.map(pr => pr.mergedAt.slice(0, 7)))].sort().slice(-6);
  const max = Math.max(...months.map(([, n]) => n));
  const bars = months.map(([month, n], i) => {
    const label = Number(month.slice(5)) + '月';
    return `<button type="button" data-month="${month}" aria-label="${month.slice(0, 4)}年${label} ${n} 条合并记录" title="查看 ${month} 的合并记录" style="--ratio:${n / max};--column:${i}"><span class="month">${label}</span><span class="bar"><span>${n}</span></span></button>`;
  });
  const years = [...new Set(months.map(([m]) => m.slice(0, 4)))].join(' – ');
  return `<div class="histogram">${bars.join('')}</div><div class="plot-caption"><span>${years}</span><span>选择月份查看记录</span></div>`;
}

function ledger(rows, day) {
  const ms = 86400000;
  const end = Date.parse(day);
  const days = tally(rows.map(pr => date(pr.mergedAt)));
  const from = Math.max(end - 139 * ms, Math.min(...[...days.keys()].map(d => Date.parse(d))));
  const stamp = i => date(from + ms * i);
  const counts = Array.from({ length: 1 + (end - from) / ms }, (_, i) => days.get(stamp(i)) ?? 0);
  const peak = Math.max(...counts);
  const top = counts.indexOf(peak);
  const caption = peak ? `${stamp(top)} 为图中最高点，当日合并 ${peak} 个 PR，按 UTC 日期统计` : '本期没有合并记录，按 UTC 日期统计';
  const ticks = counts.map((n, i) => n ? `M${3 * i + 1.5} 46v-${(42 * n / peak).toFixed(1)}` : '').join('');
  const highlight = peak ? `<path d="M${3 * top + 1.5} 46V4" stroke="#a44328" stroke-width="2.8"></path>` : '';
  const range = [stamp(0), day].map(d => d.replaceAll('-', '.')).join(' — ');
  return `<figure class="ledger"><figcaption><span>每日合并数</span><span>${range}</span></figcaption><svg viewBox="0 0 ${3 * counts.length} 48" preserveAspectRatio="none" role="img" aria-label="${caption}"><path d="${ticks}" fill="none" stroke="currentColor" stroke-width="1.9"></path>${highlight}</svg></figure>`;
}

function fragments({ day, rows }, reading) {
  const n = rows.length;
  const repos = new Set(rows.map(pr => pr.repo)).size;
  const summary = `${repos} 个公开仓库提交的 ${n} 个 PR 已合并。`;
  const parts = [
    `<p class="tty-summary">截至 ${day}，我向其他账号名下的 ${summary}`,
    `<p class="tally">我向 ${summary}</p>`,
    `<summary>全部合并记录 <span>(${n})</span>`,
    `<p class="scope">截至 ${day}，`,
    `<output for="search" id="total" aria-live="polite">${n} 条</output>`,
    `<ol id="pulls">${rows.map(entry).join('')}</ol>`,
  ];
  if (!reading) parts.push(
    `<div class="counts"><span><strong>${n}</strong> 已合并</span><span><strong>${repos}</strong> 个仓库</span></div>`,
    activity(rows), ledger(rows, day), `<span>PR ARCHIVE</span><span>${day}</span>`,
  );
  return parts;
}

// Only replace complete blocks that reproduce the previous release byte for byte.
export function refresh(documents, rows, today) {
  const before = snapshot(documents[0]);
  assert.equal(documents.length, pages.length);
  assert(date(today) === today && today >= before.day && rows.every(r => date(r.mergedAt) <= today));
  const urls = new Set(rows.map(pr => pr.url.toLowerCase()));
  assert(urls.size === rows.length && before.rows.every(pr => urls.has(pr.url.toLowerCase())), 'Missing previously published PR');
  const unchanged = rows.length === before.rows.length && rows.every((pr, i) =>
    ['url', 'title', 'mergedAt'].every(key => pr[key] === before.rows[i][key]));
  const day = unchanged && before.day.slice(0, 7) === today.slice(0, 7) ? before.day : today;
  return documents.map((html, index) => {
    const reading = pages[index] === 'read/index.html';
    const next = fragments({ day, rows }, reading);
    fragments(before, reading).forEach((old, i) => {
      const start = html.indexOf(old);
      assert(start >= 0 && start === html.lastIndexOf(old), 'Unexpected block ' + i + ' in ' + pages[index]);
      html = html.slice(0, start) + next[i] + html.slice(start + old.length);
    });
    return html;
  });
}

async function main() {
  const rows = await collect();
  const profile = await github('/repos/dvd233/dvd233/contents/README.md?ref=main');
  assert(profile.encoding === 'base64' && profile.type === 'file');
  const delta = compareProfile(Buffer.from(profile.content, 'base64').toString('utf8'), rows);
  console.log(`Public upstream: ${rows.length} merges in ${new Set(rows.map(row => row.repo)).size} repositories.`);
  if (delta) console.warn(`::warning::GitHub has ${delta} more merges than the last profile run.`);
  else console.log('Matched the profile for every upstream repository.');
  const originals = pages.map(file => readFileSync(file, 'utf8'));
  const today = date(Date.now());
  const updated = refresh(originals, rows, today);
  assert.deepEqual(refresh(updated, rows, today), updated);
  const changed = pages.filter((_, i) => updated[i] !== originals[i]);
  console.log(changed.length ? 'Changed: ' + changed.join(', ') : 'Snapshot unchanged.');
  if (!process.argv.includes('--check')) {
    for (const [i, file] of pages.entries()) {
      if (changed.includes(file)) writeFileSync(file, updated[i], 'utf8');
    }
  }
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) await main();
