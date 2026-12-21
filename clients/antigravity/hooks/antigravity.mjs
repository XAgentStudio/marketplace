import { execFileSync } from 'node:child_process';
import { realpathSync, statSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const plugin = realpathSync.native(fileURLToPath(new URL('../', import.meta.url)));
const inside = (base, dir) => {
  const delta = path.relative(base, dir);
  return delta !== '..' && !delta.startsWith('..' + path.sep) && !path.isAbsolute(delta);
};
function directory(raw) {
  if (typeof raw !== 'string' || !path.isAbsolute(raw)) throw Error();
  const dir = realpathSync.native(raw);
  if (!statSync(dir).isDirectory() || dir === path.dirname(dir) || inside(plugin, dir)) throw Error();
  return dir;
}
async function start() {
  let body = '';
  for await (const chunk of process.stdin.setEncoding('utf8')) {
    body += chunk;
    if (body.length > 1024 * 1024) return {};
  }
  const event = JSON.parse(body);
  if (event?.hookEventName && event.hookEventName !== 'SessionStart') return {};
  const roots = event?.workspacePaths;
  if (!Array.isArray(roots) || roots.length !== 1) return {};
  const root = directory(roots[0]);
  const cwd = event.cwd ? directory(event.cwd) : root;
  if (!inside(root, cwd)) return {};
  const script = path.join(plugin, 'hooks', 'mymemory-session-start.mjs');
  const text = execFileSync(process.execPath, [script, '--client=plain'], {
    cwd, stdio: ['ignore', 'pipe', 'pipe'], encoding: 'utf8', windowsHide: true,
    timeout: 6500, maxBuffer: 256 * 1024,
  }).trim();
  return text ? { injectSteps: [{ systemMessage: { systemMessage: text } }] } : {};
}

console.log(JSON.stringify(await start().catch(() => ({}))));
