function beautySum(s) {
  let total = 0;
  for (let i = 0; i < s.length; i++) {
    const count = {};
    for (let j = i; j < s.length; j++) {
      count[s[j]] = (count[s[j]] ?? 0) + 1;
      const values = Object.values(count);
      total += Math.max(...values) - Math.min(...values);
    }
  }
  return total;
}

module.exports = { beautySum };
