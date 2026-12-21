#!/usr/bin/env node
import { runStart } from '../client-runtime.mjs';
const config = {
  apiUrl: process.env.MYMEMORY_API_URL || "http://localhost:3400",
  token: process.env.MYMEMORY_TOKEN,
  defaultRef: process.env.MYMEMORY_PROJECT_REF,
};
config.codexPlugin = true;
await runStart(config);
