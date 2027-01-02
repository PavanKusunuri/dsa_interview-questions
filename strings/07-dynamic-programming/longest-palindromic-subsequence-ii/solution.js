function longestPalindromeSubseqIi(s) {
  const memo = new Map();
  const best = (i, j, outer) => {
    if (i >= j) return 0;
    const key = `${i},${j},${outer}`;
    if (!memo.has(key)) {
      memo.set(
        key,
        s[i] === s[j] && s[i] !== outer
          ? 2 + best(i + 1, j - 1, s[i])
          : Math.max(best(i + 1, j, outer), best(i, j - 1, outer)),
      );
    }
    return memo.get(key);
  };
  return best(0, s.length - 1, '');
}

module.exports = { longestPalindromeSubseqIi };
