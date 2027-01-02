function thirdMax(nums) {
  const top = [...new Set(nums)].sort((a, b) => b - a);
  return top.length >= 3 ? top[2] : top[0];
}

module.exports = { thirdMax };
