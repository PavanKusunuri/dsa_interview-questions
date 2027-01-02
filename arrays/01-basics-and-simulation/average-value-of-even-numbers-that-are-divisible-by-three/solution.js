function averageValue(nums) {
  const chosen = nums.filter((x) => x % 6 === 0);
  return chosen.length ? Math.floor(chosen.reduce((a, b) => a + b, 0) / chosen.length) : 0;
}

module.exports = { averageValue };
