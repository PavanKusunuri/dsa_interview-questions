function lexicographicRank(s) {
  const factorial = (n) => (n <= 1 ? 1 : n * factorial(n - 1));
  let rank = 1;
  for (let i = 0; i < s.length; i++) {
    let smaller = 0;
    for (let j = i + 1; j < s.length; j++) {
      if (s[j] < s[i]) smaller++;
    }
    rank += smaller * factorial(s.length - i - 1);
  }
  return rank;
}

module.exports = { lexicographicRank };
