#!/usr/bin/env node
import { readFileSync } from 'node:fs';
import { resolve, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = dirname(fileURLToPath(import.meta.url));
const csvPath = resolve(__dirname, '../data/agents-policy-snapshot-2026.csv');

function parseCsvLine(line) {
  const fields = [];
  let cur = '';
  let inQuotes = false;
  for (let i = 0; i < line.length; i += 1) {
    const ch = line[i];
    if (ch === '"') {
      if (inQuotes && line[i + 1] === '"') {
        cur += '"';
        i += 1;
      } else {
        inQuotes = !inQuotes;
      }
    } else if (ch === ',' && !inQuotes) {
      fields.push(cur);
      cur = '';
    } else {
      cur += ch;
    }
  }
  fields.push(cur);
  return fields;
}

const raw = readFileSync(csvPath, 'utf8').trim().split(/\r?\n/);
const headers = parseCsvLine(raw[0]);
const rows = raw.slice(1).map((line) => {
  const vals = parseCsvLine(line);
  return Object.fromEntries(headers.map((h, idx) => [h, vals[idx]]));
});

const storageDays = rows
  .map((r) => (r.free_storage_days === 'null' ? null : Number(r.free_storage_days)))
  .filter((n) => typeof n === 'number' && Number.isFinite(n))
  .sort((a, b) => a - b);

const medianStorage =
  storageDays.length % 2 === 1
    ? storageDays[Math.floor(storageDays.length / 2)]
    : (storageDays[storageDays.length / 2 - 1] + storageDays[storageDays.length / 2]) / 2;

const zeroServiceCount = rows.filter((r) =>
  /^(0%|0 USD|Currently 0 USD|No added purchasing fee)/i.test(r.service_fee_policy),
).length;

console.log(`Total audited active buying agents: ${rows.length}`);
console.log(`Agents with published storage days: ${storageDays.length}`);
console.log(`Free storage range: ${storageDays[0]} – ${storageDays[storageDays.length - 1]} days (median: ${medianStorage} days)`);
console.log(`Agents advertising 0% / $0 base purchasing fee: ${zeroServiceCount}/${rows.length}`);
console.log('\nBreakdown by free storage window:');
const buckets = {};
for (const d of storageDays) {
  buckets[d] = (buckets[d] || 0) + 1;
}
for (const [days, count] of Object.entries(buckets)) {
  console.log(`  - ${days} days: ${count} agent(s)`);
}
