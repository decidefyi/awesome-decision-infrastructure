import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';
import { validateGuide } from './check.mjs';

const readme = readFileSync(new URL('../README.md', import.meta.url), 'utf8');
const manifest = JSON.parse(readFileSync(new URL('../sources.json', import.meta.url), 'utf8'));

test('the portable guide has dated sources, scope notes and disclosed first-party entries', () => {
  assert.equal(validateGuide(readme, manifest).entries, 16);
  const undisclosed = readme.replace('**[first-party]**', '');
  assert.throws(() => validateGuide(undisclosed, manifest), /first-party disclosure/);
  assert.throws(() => validateGuide(`${readme}\nhttps://example.org/api/decision-mcp`, manifest), /private or authentication/);
});
