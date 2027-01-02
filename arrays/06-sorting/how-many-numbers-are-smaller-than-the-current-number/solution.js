function smallerNumbersThanCurrent(nums) {
  const s = [...nums].sort((a, b) => a - b);
  const first = new Map();
  s.forEach((x, i) => first.has(x) || first.set(x, i));
  return nums.map((x) => first.get(x));
}

module.exports = { smallerNumbersThanCurrent };
