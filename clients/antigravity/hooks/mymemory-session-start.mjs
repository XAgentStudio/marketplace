import { readFileSync } from 'node:fs';
import { runStart } from '../client-runtime.mjs';
const apiUrl = "http://localhost:3400";
const settings = JSON.parse(readFileSync(new URL('../mcp_config.json', import.meta.url), 'utf8'));
if (settings.mcpServers?.mymemory?.url !== apiUrl + '/mcp') throw Error('MyMemory 服务地址不一致，请重新下载插件。');
process.env.MYMEMORY_HOOK_CLIENT = 'antigravity';
await runStart({ apiUrl });
