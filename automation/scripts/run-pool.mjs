import 'dotenv/config';
import { spawnSync } from 'node:child_process';
import { mkdirSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const selected = process.argv[2];
const allowed = new Set(['pool-a', 'pool-b', 'pool-c', 'all']);
if (!allowed.has(selected)) {
  console.error('Usage: node scripts/run-pool.mjs <pool-a|pool-b|pool-c|all>');
  process.exit(2);
}

const scriptPath = fileURLToPath(import.meta.url);
const isWindows = process.platform === 'win32';
const command = isWindows ? 'npx.cmd' : 'npx';

if (selected === 'all') {
  let failed = false;
  for (const pool of ['pool-a', 'pool-b', 'pool-c']) {
    const result = spawnSync(process.execPath, [scriptPath, pool], { stdio: 'inherit', env: process.env });
    if (result.error || result.status !== 0) failed = true;
  }
  process.exit(failed ? 1 : 0);
}

const studentId = process.env.STUDENT_ID || 'YOUR_STUDENT_ID';
const stamp = new Date().toISOString().replaceAll(':', '-');
const reportDir = path.join('reports', `${selected}-${stamp}`);
mkdirSync(reportDir, { recursive: true });

const target = `tests/${selected}.spec.js`;
const baseURL = selected === 'pool-c'
  ? (process.env.ADMIN_BASE_URL || 'http://localhost:5174')
  : (process.env.WEB_BASE_URL || 'http://localhost:5173');
const env = {
  ...process.env,
  STUDENT_ID: studentId,
  ACTIVE_POOL: selected,
  BASE_URL: baseURL,
  PLAYWRIGHT_HTML_OUTPUT_DIR: reportDir
};
const result = spawnSync(command, ['playwright', 'test', target], {
  stdio: 'inherit',
  env,
  shell: isWindows
});

if (result.error) {
  console.error(`Could not start Playwright: ${result.error.message}`);
  process.exit(1);
}
if (result.status !== 0) process.exit(result.status ?? 1);
console.log(`\nHTML report: ${path.resolve(reportDir)}`);
console.log(`Report title is configured to display: Run by: ${studentId} | ISO timestamp`);
