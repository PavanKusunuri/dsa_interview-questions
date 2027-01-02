function sumDistance(nums, s, d) {
  const final = nums.map((x, i) => (s[i] === 'R' ? x + d : x - d)).sort((a, b) => a - b);
  let total = 0;
  let prefix = 0;
  final.forEach((x, i) => {
    total = (total + (x * i - prefix)) % 1000000007;
    prefix += x;
  });
  return total;
}

module.exports = { sumDistance };
