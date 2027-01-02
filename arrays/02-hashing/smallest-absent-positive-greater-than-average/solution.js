function smallestAbsent(nums) {
  const present = new Set(nums);
  let x = Math.max(1, Math.floor(nums.reduce((a, b) => a + b, 0) / nums.length) + 1);
  while (present.has(x)) x++;
  return x;
}

module.exports = { smallestAbsent };
