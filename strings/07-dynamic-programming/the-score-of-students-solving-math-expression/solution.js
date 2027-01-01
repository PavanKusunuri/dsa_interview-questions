function scoreOfStudents(s, answers) {
  const memo = new Map();
  const values = (i, j) => {
    if (i === j) return new Set([Number(s[i])]);
    const key = i * 64 + j;
    if (memo.has(key)) return memo.get(key);
    const result = new Set();
    for (let k = i + 1; k < j; k += 2) {
      for (const a of values(i, k - 1)) {
        for (const b of values(k + 1, j)) {
          const v = s[k] === '+' ? a + b : a * b;
          if (v <= 1000) result.add(v);
        }
      }
    }
    memo.set(key, result);
    return result;
  };
  const correct = s
    .split('+')
    .reduce((sum, term) => sum + term.split('*').reduce((p, f) => p * Number(f), 1), 0);
  const possible = values(0, s.length - 1);
  return answers.reduce((sum, a) => sum + (a === correct ? 5 : possible.has(a) ? 2 : 0), 0);
}

module.exports = { scoreOfStudents };
