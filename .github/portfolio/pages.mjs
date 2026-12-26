import { execFileSync } from 'node:child_process';
import { readFileSync } from 'node:fs';
import { setTimeout as sleep } from 'node:timers/promises';
import { pathToFileURL } from 'node:url';
import { pages } from './sync.mjs';

function request(endpoint, method = 'GET') {
  const response = execFileSync('gh', ['api', '--method', method, 'repos/dvd233/dvd233.github.io/' + endpoint]);
  return JSON.parse(response);
}

export async function publish(head, rebuild, api = request, wait = sleep) {
  const latest = () => api('pages/builds/latest');
  const previous = latest();
  const live = build => build.commit === head && build.status === 'built';
  if (!rebuild && live(previous)) return;

  // GITHUB_TOKEN pushes do not start a branch-based Pages build.
  const site = api('pages');
  if (site.build_type !== 'legacy' || site.source.branch !== 'main' || site.source.path !== '/') {
    throw new Error('Unexpected Pages source');
  }
  if (api('git/ref/heads/main').object.sha !== head) throw new Error('main advanced before deployment');
  api('pages/builds', 'POST');
  console.log('Requested Pages build for', head);
  for (let attempt = 0; attempt < 48; attempt++) {
    await wait(10000);
    const build = latest();
    if (build.url === previous.url && live(previous)) continue;
    if (live(build)) {
      console.log('Published', build.url, build.commit);
      return;
    }
    if (build.url !== previous.url && build.status === 'errored') throw new Error('Pages build failed');
  }
  throw new Error('Pages did not publish the expected commit in time');
}

export async function verifySite(get = fetch, wait = sleep) {
  const pending = new Map(pages.map(file => [
    'https://dvd233.github.io/' + file.replace(/index\.html$/, ''), readFileSync(file),
  ]));
  for (let attempt = 0; attempt < 12; attempt++) {
    for (const [url, expected] of pending) {
      try {
        const r = await get(url, { redirect: 'error', signal: AbortSignal.timeout(8000) });
        if (r.ok && expected.equals(Buffer.from(await r.arrayBuffer()))) {
          console.log('Verified', url, expected.length, 'bytes');
          pending.delete(url);
        }
      } catch (error) {
        console.warn('Request failed:', url, error.message);
      }
    }
    if (!pending.size) return;
    await wait(10000);
  }
  throw new Error('Pages did not serve the expected bytes: ' + [...pending.keys()].join(', '));
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const head = execFileSync('git', ['rev-parse', 'HEAD'], { encoding: 'utf8' }).trim();
  await publish(head, process.env.REBUILD === 'true');
  await verifySite();
}
