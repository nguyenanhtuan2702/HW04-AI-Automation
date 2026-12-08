import { randomBytes } from 'node:crypto';

/**
 * Build a value that is unique per browser project and per run, so the three
 * browsers that share one SUT database never collide on emails or codes.
 */
export function uniqueSuffix(projectName) {
  const stamp = Date.now().toString(36);
  const rand = randomBytes(3).toString('hex');
  return `${projectName}-${stamp}-${rand}`;
}

/** Replace every {uid} placeholder in a string taken from a test-data file. */
export function fillPlaceholders(value, uid) {
  return typeof value === 'string' ? value.replaceAll('{uid}', uid) : value;
}
