import 'dotenv/config';
import { spawnSync } from 'node:child_process';
import { existsSync, mkdirSync, readFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

// Usage: node scripts/run-pool.mjs <name|all>
//   <name> is any tests/<name>.spec.js that has a matching test-data/<name>.json
//   (pool-a, pool-b, pool-c, or a new feature such as fr-05).
//   "all" runs the three graded pools one after another.
const selected = process.argv[2];
const scriptPath = fileURLToPath(import.meta.url);
const root = path.resolve(path.dirname(scriptPath), '..');
const isWindows = process.platform === 'win32';
const command = isWindows ? 'npx.cmd' : 'npx';

if (!selected || !/^[a-z0-9-]+$/.test(selected)) {
  console.error('Usage: node scripts/run-pool.mjs <pool-a|pool-b|pool-c|all|feature-slug>');
  process.exit(2);
}

if (selected === 'all') {
  let failed = false;
  for (const pool of ['pool-a', 'pool-b', 'pool-c']) {
    const result = spawnSync(process.execPath, [scriptPath, pool], { stdio: 'inherit', env: process.env });
    if (result.error || result.status !== 0) failed = true;
  }
  process.exit(failed ? 1 : 0);
}

const target = `tests/${selected}.spec.js`;
const dataFile = path.join(root, 'test-data', `${selected}.json`);
if (!existsSync(path.join(root, target)) || !existsSync(dataFile)) {
  console.error(`Missing ${target} or test-data/${selected}.json`);
  process.exit(2);
}

// The data file names the environment variable that holds its base URL.
const defaults = { WEB_BASE_URL: 'http://localhost:5173', ADMIN_BASE_URL: 'http://localhost:5174' };
const baseUrlVar = JSON.parse(readFileSync(dataFile, 'utf8')).baseUrl || 'WEB_BASE_URL';
if (!(baseUrlVar in defaults)) {
  console.error(`test-data/${selected}.json: "baseUrl" must be WEB_BASE_URL or ADMIN_BASE_URL`);
  process.exit(2);
}
const baseURL = process.env[baseUrlVar] || defaults[baseUrlVar];

const studentId = process.env.STUDENT_ID || 'YOUR_STUDENT_ID';
const stamp = new Date().toISOString().replaceAll(':', '-');
const reportDir = path.join('reports', `${selected}-${stamp}`);
mkdirSync(reportDir, { recursive: true });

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
console.log(`\nHTML report: ${path.resolve(reportDir)}`);
console.log(`Report title is configured to display: Run by: ${studentId} | ISO timestamp`);
if (result.status !== 0) process.exit(result.status ?? 1);
