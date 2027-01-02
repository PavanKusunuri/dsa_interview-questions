function kthPalindrome(queries, intLength) {
  const first = 10 ** Math.floor((intLength - 1) / 2);
  return queries.map((q) => {
    const root = first + q - 1;
    if (root >= first * 10) return -1;
    const s = String(root);
    return Number(s + [...s].reverse().join('').slice(intLength % 2));
  });
}

module.exports = { kthPalindrome };
