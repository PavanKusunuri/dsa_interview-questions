#!/usr/bin/env node
/**
 * Run every JavaScript solution against its tests.json.
 *
 * Usage:
 *   node scripts/run_tests.js            # all problems
 *   node scripts/run_tests.js anagram    # only folders whose path contains "anagram"
 */
const fs = require('fs');
const path = require('path');

const ROOT = path.join(__dirname, '..', 'strings');

const toCamel = (name) => name.replace(/_([a-z0-9])/g, (_, c) => c.toUpperCase());

// JSON round-trip (turns undefined into null), then sort object keys.
const canon = (value) => JSON.parse(JSON.stringify(value === undefined ? null : value));
const key = (value) =>
  JSON.stringify(value, (_, v) =>
    v && typeof v === 'object' && !Array.isArray(v)
      ? Object.fromEntries(Object.entries(v).sort(([a], [b]) => (a < b ? -1 : 1)))
      : v
  );

const sortByKey = (list) => [...list].sort((a, b) => (key(a) < key(b) ? -1 : 1));
const deepSort = (value) => (Array.isArray(value) ? sortByKey(value.map(deepSort)) : value);

function matches(actual, expected, mode) {
  const a = canon(actual);
  if (mode === 'unordered') return key(sortByKey(a)) === key(sortByKey(expected));
  if (mode === 'deep_unordered') return key(deepSort(a)) === key(deepSort(expected));
  if (mode === 'any_of') return expected.some((e) => key(a) === key(e));
  return key(a) === key(expected);
}

function runCase(solution, spec, rawArgs) {
  const args = JSON.parse(JSON.stringify(rawArgs));
  if (spec.design) {
    const [ops, opArgs] = args;
    const obj = new solution[ops[0]](...opArgs[0]);
    return [null, ...ops.slice(1).map((op, i) => obj[toCamel(op)](...opArgs[i + 1]))];
  }
  const result = solution[toCamel(spec.fn)](...args);
  if ('mutates' in spec) return args[spec.mutates]; // edits an argument in place
  if ('prefix' in spec) return [result, args[spec.prefix].slice(0, result)]; // returns k
  return result;
}

const needle = process.argv[2] || '';
let problems = 0;
let cases = 0;
const failures = [];

for (const category of fs.readdirSync(ROOT).sort()) {
  const categoryDir = path.join(ROOT, category);
  if (!fs.statSync(categoryDir).isDirectory()) continue;
  for (const slug of fs.readdirSync(categoryDir).sort()) {
    const folder = path.join(categoryDir, slug);
    const testsFile = path.join(folder, 'tests.json');
    const label = `${category}/${slug}`;
    if (!label.includes(needle) || !fs.existsSync(testsFile)) continue;

    const spec = JSON.parse(fs.readFileSync(testsFile, 'utf8'));
    problems += 1;
    let solution;
    try {
      solution = require(path.join(folder, 'solution.js'));
    } catch (error) {
      failures.push(`${label}: import failed: ${error.message}`);
      continue;
    }
    spec.cases.forEach(([args, expected], i) => {
      cases += 1;
      try {
        const actual = runCase(solution, spec, args);
        if (!matches(actual, expected, spec.compare || 'exact')) {
          failures.push(
            `${label} case ${i + 1}: expected ${JSON.stringify(expected)}, got ${JSON.stringify(actual)}`
          );
        }
      } catch (error) {
        failures.push(`${label} case ${i + 1}: threw ${error.message}`);
      }
    });
  }
}

failures.forEach((f) => console.log('FAIL', f.slice(0, 400)));
console.log(`JavaScript: ${problems} problems, ${cases} cases, ${failures.length} failures`);
process.exit(failures.length ? 1 : 0);
