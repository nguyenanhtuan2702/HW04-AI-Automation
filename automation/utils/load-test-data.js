import { readFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const here = path.dirname(fileURLToPath(import.meta.url));
const dataDirectory = path.resolve(here, '../test-data');

/** Load external JSON test data; keep test values out of inline spec arrays. */
export async function loadTestData(fileName) {
  if (!/^[a-z0-9-]+\.json$/i.test(fileName)) {
    throw new Error(`Unsupported test-data filename: ${fileName}`);
  }

  const fullPath = path.join(dataDirectory, fileName);
  const raw = await readFile(fullPath, 'utf8');
  const parsed = JSON.parse(raw);
  if (!Array.isArray(parsed.cases)) {
    throw new Error(`${fileName} must contain a top-level "cases" array.`);
  }
  return parsed.cases;
}
