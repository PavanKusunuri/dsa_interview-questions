function countDistinctStrings(s, k) {
  let result = 1;
  for (let i = 0; i <= s.length - k; i++) result = (result * 2) % 1000000007;
  return result;
}

module.exports = { countDistinctStrings };
