function maxCompatibilitySum(students, mentors) {
  const m = students.length;
  const score = students.map((s) => mentors.map((t) => s.filter((a, k) => a === t[k]).length));
  const best = new Array(1 << m).fill(0);
  for (let mask = 0; mask < 1 << m; mask++) {
    let i = 0;
    for (let j = 0; j < m; j++) i += (mask >> j) & 1;
    for (let j = 0; j < m; j++) {
      if ((mask >> j) & 1) continue;
      const next = mask | (1 << j);
      best[next] = Math.max(best[next], best[mask] + score[i][j]);
    }
  }
  return best[(1 << m) - 1];
}

module.exports = { maxCompatibilitySum };
