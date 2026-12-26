import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { collect, compareProfile, pages, refresh, snapshot } from './sync.mjs';
import { publish, verifySite } from './pages.mjs';

const html = pages.map(file => readFileSync(file, 'utf8'));
const { day, rows } = snapshot(html[0]);
const plus = days => new Date(Date.parse(day) + days * 86400000).toISOString().slice(0, 10);
const url = (repo, number) => 'https://github.com/' + repo + '/pull/' + number;
function record(number, repo = 'sample/upstream', visibility = 'PUBLIC') {
  return {
    number, title: 'Title ' + number, url: url(repo, number),
    mergedAt: day + 'T12:00:00Z', state: 'MERGED',
    author: { login: 'dvd233' }, repository: { nameWithOwner: repo, visibility },
  };
}
function chunk(nodes, totalCount = nodes.length, next = false) {
  return { totalCount, nodes, pageInfo: { endCursor: nodes.at(-1)?.url, hasNextPage: next } };
}

test('page by cursor, exclude own and non-public PRs, order by merge time', async () => {
  const front = Array.from({ length: 100 }, (_, i) => record(i + 1));
  const tail = [
    { ...record(1, 'sample/second'), mergedAt: day + 'T19:00:00Z' },
    record(3, 'dvd233/project'), record(1, 'other/project', 'PRIVATE'),
    record(5, 'other/project', 'INTERNAL'),
  ];
  const all = await collect(async cursor => {
    if (cursor === null) return chunk(front, 104, true);
    assert.equal(cursor, front.at(-1).url);
    return chunk(tail, 104);
  });
  assert.equal(all.length, 101);
  assert.equal(all[0].url, 'https://github.com/sample/second/pull/1');
  assert(all.slice(1).every(pr => pr.repo === 'sample/upstream'));
});

test('reject incomplete or unstable enumeration, duplicates and invalid records', async () => {
  const front = Array.from({ length: 100 }, (_, i) => record(i + 1));
  for (const page of [chunk([]), chunk([record(1)], 2), chunk([record(1), record(1)]),
    chunk(front, 101, false), chunk([record(1)], 1, true)]) {
    await assert.rejects(collect(async () => page));
  }
  for (const patch of [
    { state: 'CLOSED' }, { author: { login: 'other' } }, { mergedAt: null },
    { title: ' ' }, { repository: null }, { url: 'https://example.org/project/pull/1' },
  ]) await assert.rejects(collect(async () => chunk([{ ...record(1), ...patch }])));
  await assert.rejects(collect(async cursor =>
    cursor ? chunk([record(101)], 102) : chunk(front, 101, true)), /count changed/);
  await assert.rejects(collect(async cursor => cursor
    ? { ...chunk([record(101)], 101), pageInfo: { endCursor: cursor, hasNextPage: false } }
    : chunk(front, 101, true)), /Invalid cursor/);
});

test('existing release is reproduced exactly, no daily churn', () => {
  assert.deepEqual(refresh(html, rows, day), html);
  if (plus(1).slice(0, 7) === day.slice(0, 7)) assert.deepEqual(refresh(html, rows, plus(1)), html);
});

test('one new PR updates every page, the chart, and the escaped title only once', async () => {
  const title = 'A <b> & "B" 这不是标签 </li> $& &#39;';
  const [extra] = await collect(async () => chunk([{
    ...record(424242, 'sample/portfolio-test'), title, mergedAt: plus(1) + 'T00:00:00Z',
  }]));
  const next = [extra, ...rows];
  const output = refresh(html, next, plus(1));
  const repos = new Set(next.map(pr => pr.repo)).size;
  for (const [i, body] of output.entries()) {
    assert.deepEqual(snapshot(body), { day: plus(1), rows: next });
    assert(!body.includes(title));
    assert(body.includes('&lt;/li&gt; $&amp; &amp;#39;'));
    assert(body.includes(repos + ' 个公开仓库提交的 ' + next.length + ' 个 PR'));
    assert(body.includes('全部合并记录 <span>(' + next.length + ')</span>'));
    assert(body.includes('id="total" aria-live="polite">' + next.length + ' 条'));
    if (pages[i] === 'read/index.html') continue;
    const month = plus(1).slice(0, 7);
    const count = next.filter(p => p.mergedAt.startsWith(month)).length;
    assert(body.includes('data-month="' + month + '"'));
    assert(body.includes('月 ' + count + ' 条合并记录" title="查看 ' + month));
    assert(body.includes(plus(1).replaceAll('-', '.') + '</span></figcaption>'));
  }
  assert.deepEqual(refresh(output, next, plus(1)), output);
});

test('new titles refresh in place, missing rows or altered layouts block publication', () => {
  const renamed = [{ ...rows[0], title: 'An edited title' }, ...rows.slice(1)];
  const output = refresh(html, renamed, day);
  assert.equal(snapshot(output[2]).rows[0].title, 'An edited title');
  assert.throws(() => refresh(html, rows.slice(1), day), /Missing previously/);
  const broken = [...html];
  broken[2] = broken[2].replace('id="total"', 'id="unknown"');
  assert.throws(() => refresh(broken, rows, day), /Unexpected block/);
});

test('after a gap of over twenty weeks there is no phantom peak or invalid SVG', () => {
  const output = refresh(html, rows, plus(160));
  assert(output[0].includes('本期没有合并记录'));
  assert(!output[0].includes('NaN'));
  assert.equal(snapshot(output[0]).day, plus(160));
  assert.deepEqual(refresh(output, rows, plus(160)), output);
});

test('reconcile project counts even when overall totals match', () => {
  const profile = `<!--START_SECTION:oss-footprint-->
| **Total across 1 upstream projects** |  | **3** | **2** | **1** |
| [project](https://github.com/a/b) | 1 | 3 | 2 | 1 |
<!--END_SECTION:oss-footprint-->`;
  const item = { repo: 'a/b' };
  assert.equal(compareProfile(profile, [item, item]), 0);
  assert.equal(compareProfile(profile, [item, item, { repo: 'c/d' }]), 1);
  assert.throws(() => compareProfile(profile, [item, { repo: 'c/d' }]), /fewer merges/);
  assert.throws(() => compareProfile(profile.replace('| 3 | 2 |', '| 3 | 1 |'), [item]), /Incomplete/);
});

const noWait = async () => {};
const legacy = { build_type: 'legacy', source: { branch: 'main', path: '/' } };

test('publish exactly once after a changed commit and recover a previous failed build', async () => {
  for (const previous of [
    { commit: 'old', status: 'built', url: '1' },
    { commit: 'new', status: 'errored', url: '1' },
  ]) {
    const builds = [previous, previous, { commit: 'new', status: 'building', url: '2' },
      { commit: 'new', status: 'built', url: '2' }];
    const writes = [];
    const api = (path, method) => {
      if (method === 'POST') writes.push(path);
      if (path === 'pages/builds/latest') return builds.shift();
      if (path === 'pages') return legacy;
      if (path === 'git/ref/heads/main') return { object: { sha: 'new' } };
    };
    await publish('new', false, api, noWait);
    assert.deepEqual(writes, ['pages/builds']);
    assert.equal(builds.length, 0);
  }
});

test('skip a completed deployment and refuse to build a different main', async () => {
  const latest = { commit: 'new', status: 'built', url: '1' };
  await publish('new', false, path => {
    assert.equal(path, 'pages/builds/latest');
    return latest;
  }, noWait);
  await assert.rejects(publish('old', false, path => {
    if (path === 'pages/builds/latest') return latest;
    if (path === 'pages') return legacy;
    assert.equal(path, 'git/ref/heads/main');
    return { object: { sha: 'new' } };
  }, noWait), /main advanced/);
});

test('do not accept an earlier successful build when rebuilding the same commit', async () => {
  const previous = { commit: 'new', status: 'built', url: '1' };
  const builds = [previous, previous, { commit: 'new', status: 'errored', url: '2' }];
  const api = path => {
    if (path === 'pages/builds/latest') return builds.shift();
    if (path === 'pages') return legacy;
    if (path === 'git/ref/heads/main') return { object: { sha: 'new' } };
  };
  await assert.rejects(publish('new', true, api, noWait), /build failed/);
});

test('verify every public HTML response and retry stale bytes only', async () => {
  const requests = [];
  await verifySite(async u => {
    const path = new URL(u).pathname;
    requests.push(path);
    if (requests.length === 2) return new Response('outdated');
    return new Response(readFileSync(path.slice(1) + 'index.html'));
  }, noWait);
  assert.deepEqual(requests, ['/', '/about-me/', '/read/', '/about-me/']);
  await assert.rejects(verifySite(async () => new Response('old'), noWait), /expected bytes/);
});
