#!/usr/bin/env node
/**
 * Run every JavaScript solution against its tests.json.
 *
 * Usage:
 *   node scripts/run_tests.js            # all problems
 *   node scripts/run_tests.js anagram    # only folders whose path contains "anagram"
 *   node scripts/run_tests.js arrays/    # one topic
 */
const fs = require('fs');
const path = require('path');

const REPO = path.join(__dirname, '..');
const TOPICS = ['strings', 'arrays'];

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

// Equal, allowing rounding error in floating-point numbers.
function close(a, b) {
  if (typeof a === 'number' && typeof b === 'number') return Math.abs(a - b) <= 1e-4 * Math.max(1, Math.abs(b));
  if (Array.isArray(a) && Array.isArray(b)) return a.length === b.length && a.every((v, i) => close(v, b[i]));
  return a === b;
}

function matches(actual, expected, mode) {
  const a = canon(actual);
  if (mode === 'float') return close(a, expected);
  if (mode === 'unordered') return key(sortByKey(a)) === key(sortByKey(expected));
  if (mode === 'deep_unordered') return key(deepSort(a)) === key(deepSort(expected));
  if (mode === 'any_of') return expected.some((e) => key(a) === key(e));
  // any of the listed answers, its items in any order
  if (mode === 'any_set') return expected.some((e) => key(sortByKey(a)) === key(sortByKey(e)));
  return key(a) === key(expected);
}

// A tree in LeetCode's level-order form; `children` lists a node's child slots.
function levelForm(root, value, children) {
  const result = [];
  const queue = [root];
  for (let i = 0; i < queue.length; i++) {
    const node = queue[i];
    result.push(node ? value(node) : null);
    if (node) queue.push(...children(node));
  }
  while (result.length && result[result.length - 1] === null) result.pop();
  return result;
}

const levelOrder = (root) => levelForm(root, (n) => n.val, (n) => [n.left, n.right]);

// solutions that return nodes are compared in list form
const RETURNS = {
  tree: levelOrder,
  trees: (roots) => roots.map(levelOrder),
  quadtree: (root) =>
    levelForm(root, (n) => [Number(n.isLeaf), Number(n.val)], (n) => [n.topLeft, n.topRight, n.bottomLeft, n.bottomRight]),
};

function runCase(solution, spec, rawArgs) {
  const args = JSON.parse(JSON.stringify(rawArgs));
  if (spec.design) {
    const [ops, opArgs] = args;
    const obj = new solution[ops[0]](...opArgs[0]);
    return [null, ...ops.slice(1).map((op, i) => obj[toCamel(op)](...opArgs[i + 1]))];
  }
  // `js` is given when LeetCode's name is not the camelCase form of the Python one
  const result = solution[spec.js || toCamel(spec.fn)](...args);
  if ('mutates' in spec) return args[spec.mutates]; // edits an argument in place
  if ('prefix' in spec) return [result, args[spec.prefix].slice(0, result)]; // returns k
  if ('returns' in spec) return RETURNS[spec.returns](result);
  return result;
}

const needle = process.argv[2] || '';
let problems = 0;
let cases = 0;
const failures = [];

const labels = TOPICS.filter((topic) => fs.existsSync(path.join(REPO, topic))).flatMap((topic) =>
  fs
    .readdirSync(path.join(REPO, topic), { withFileTypes: true })
    .filter((entry) => entry.isDirectory())
    .flatMap((category) =>
      fs.readdirSync(path.join(REPO, topic, category.name)).map((slug) => `${topic}/${category.name}/${slug}`)
    )
);

for (const label of labels.sort()) {
  const folder = path.join(REPO, label);
  const testsFile = path.join(folder, 'tests.json');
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

failures.forEach((f) => console.log('FAIL', f.slice(0, 400)));
console.log(`JavaScript: ${problems} problems, ${cases} cases, ${failures.length} failures`);
process.exit(failures.length ? 1 : 0);
