function isScramble(s1, s2) {
  const memo = new Map();
  const solve = (a, b) => {
    if (a === b) return true;
    const key = `${a}|${b}`;
    if (memo.has(key)) return memo.get(key);
    let result = false;
    if ([...a].sort().join('') === [...b].sort().join('')) {
      const n = a.length;
      for (let i = 1; i < n && !result; i++) {
        result =
          (solve(a.slice(0, i), b.slice(0, i)) && solve(a.slice(i), b.slice(i))) ||
          (solve(a.slice(0, i), b.slice(n - i)) && solve(a.slice(i), b.slice(0, n - i)));
      }
    }
    memo.set(key, result);
    return result;
  };
  return solve(s1, s2);
}

module.exports = { isScramble };
