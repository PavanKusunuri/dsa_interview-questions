function sumDigitDifferences(nums) {
  const words = nums.map(String);
  const n = words.length;
  let total = 0;
  for (let p = 0; p < words[0].length; p++) {
    const count = new Array(10).fill(0);
    for (const word of words) count[word[p]]++;
    total += (n * n - count.reduce((a, c) => a + c * c, 0)) / 2;
  }
  return total;
}

module.exports = { sumDigitDifferences };
