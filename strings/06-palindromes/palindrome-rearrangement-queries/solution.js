function canMakePalindromeQueries(s, queries) {
  const n = s.length;
  const half = n / 2;
  const left = s.slice(0, half);
  const right = [...s.slice(half)].reverse().join('');
  const prefixes = (word) => {
    const rows = [new Array(26).fill(0)];
    for (const c of word) {
      const row = [...rows[rows.length - 1]];
      row[c.charCodeAt(0) - 97]++;
      rows.push(row);
    }
    return rows;
  };
  const pl = prefixes(left);
  const pr = prefixes(right);
  const wrong = [0];
  for (let i = 0; i < half; i++) wrong.push(wrong[i] + (left[i] !== right[i] ? 1 : 0));

  const count = (p, i, j) => p[j].map((v, k) => v - p[i][k]);
  const same = (x, y) => x.every((v, k) => v === y[k]);
  const bad = (i, j) => (j > i ? wrong[j] - wrong[i] : 0);
  const balanced = (p, i, j) => same(count(pl, i, j), count(pr, i, j));
  const overlap = (l1, r1, p1, l2, r2, p2) => {
    const skipped = count(p2, l1, l2);
    const fixed = count(p1, r1, r2);
    const first = count(p1, l1, r1).map((v, k) => v - skipped[k]);
    const second = count(p2, l2, r2).map((v, k) => v - fixed[k]);
    return first.every((v) => v >= 0) && same(first, second);
  };

  return queries.map(([a, b, c, d]) => {
    const [l1, r1, l2, r2] = [a, b + 1, n - 1 - d, n - c];
    const covered = bad(l1, r1) + bad(l2, r2) - bad(Math.max(l1, l2), Math.min(r1, r2));
    if (covered !== wrong[half]) return false;
    if (l1 <= l2 && r2 <= r1) return balanced(pl, l1, r1);
    if (l2 <= l1 && r1 <= r2) return balanced(pl, l2, r2);
    if (r1 <= l2 || r2 <= l1) return balanced(pl, l1, r1) && balanced(pl, l2, r2);
    if (l1 < l2) return overlap(l1, r1, pl, l2, r2, pr);
    return overlap(l2, r2, pr, l1, r1, pl);
  });
}

module.exports = { canMakePalindromeQueries };
