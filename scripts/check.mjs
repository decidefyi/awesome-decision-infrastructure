#!/usr/bin/env node
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const categories = new Set(['decision_engines', 'authorization', 'mcp_discovery', 'workflows', 'evidence_testing']);
const firstPartyHosts = new Set(['www.decide.fyi', 'decide.fyi', 'www.krafthaus.app', 'krafthaus.app']);
const privateMaterial = /\/api\/decision-mcp|\/developer-pilot\/mcp|__clerk_|dk_(?:branded_)?trial_test_|https?:\/\/(?:localhost|127\.0\.0\.1)|[?&](?:token|secret|api_key)=/i;

export function validateGuide(readme, manifest) {
  assert.equal(manifest.schemaVersion, 'decision_infrastructure_sources_v1');
  assert.equal(manifest.maintainer, 'Decide');
  assert.equal(manifest.reviewMethod, 'primary_source_documentation_only');
  assert.match(manifest.reviewedAt, /^\d{4}-\d{2}-\d{2}$/);
  assert.ok(Array.isArray(manifest.entries) && manifest.entries.length > 0 && manifest.entries.length <= 40, 'keep the guide a bounded curation');
  assert.ok(readme.includes('Maintained by **Decide**'), 'guide needs owner disclosure');
  assert.ok(readme.includes('not installed') || readme.includes('not installed,'), 'guide needs review limits');
  assert.ok(readme.includes('independent guide'), 'guide must not claim official directory status');
  assert.ok(!privateMaterial.test(readme + JSON.stringify(manifest)), 'guide must not publish private or authentication material');
  const ids = new Set();
  const urls = new Set(manifest.contextLinks || []);
  for (const entry of manifest.entries) {
    assert.ok(!ids.has(entry.id), `duplicate source id ${entry.id}`);
    ids.add(entry.id);
    assert.ok(categories.has(entry.category), `${entry.id} needs a scoped category`);
    assert.ok(entry.reviewedAt <= manifest.reviewedAt && /^\d{4}-\d{2}-\d{2}$/.test(entry.reviewedAt), `${entry.id} needs a reviewed date`);
    for (const key of ['name', 'observation', 'limitation']) assert.ok(typeof entry[key] === 'string' && entry[key].trim().length > 0, `${entry.id} needs ${key}`);
    const url = new URL(entry.url);
    assert.ok(url.protocol === 'https:' && !url.username && !url.password, `${entry.id} needs a public HTTPS source`);
    assert.equal(entry.firstParty, firstPartyHosts.has(url.hostname), `${entry.id} has incorrect first-party disclosure`);
    assert.ok(!urls.has(entry.url), `duplicate source URL ${entry.url}`);
    urls.add(entry.url);
    const line = readme.split('\n').find((line) => line.startsWith('- [') && line.includes(`](${entry.url})`));
    assert.ok(line && line.includes(entry.name), `${entry.id} needs a matching described entry`);
    assert.ok(line.includes(' — '), `${entry.id} needs an original useful description`);
    if (entry.firstParty) assert.ok(/\*\*\[first-party(?: reference)?\]\*\*/.test(line), `${entry.id} needs first-party disclosure`);
  }
  for (const match of readme.matchAll(/\[[^\]]+\]\((https:\/\/[^)]+)\)/g)) {
    assert.ok(urls.has(match[1]), `unreviewed external link ${match[1]}`);
  }
  return { entries: manifest.entries.length, categories: new Set(manifest.entries.map((entry) => entry.category)).size };
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const readme = readFileSync(new URL('../README.md', import.meta.url), 'utf8');
  const manifest = JSON.parse(readFileSync(new URL('../sources.json', import.meta.url), 'utf8'));
  const result = validateGuide(readme, manifest);
  console.log(`Guide consistency passed: ${result.entries} reviewed entries in ${result.categories} categories. Offline check only.`);
}
