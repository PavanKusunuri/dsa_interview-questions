function countPalindromicSubsequences(s) {
  const letters = [...new Set(s)];
  const memo = new Map();
  const count = (i, j) => {
    const key = i * (s.length + 1) + j;
    if (memo.has(key)) return memo.get(key);
    let total = 0;
    for (const c of letters) {
      const left = s.indexOf(c, i);
      if (left < 0 || left >= j) continue;
      const right = s.lastIndexOf(c, j - 1);
      total += left === right ? 1 : 2 + count(left + 1, right);
    }
    total %= 1000000007;
    memo.set(key, total);
    return total;
  };
  return count(0, s.length);
}

module.exports = { countPalindromicSubsequences };
