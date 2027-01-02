function distance(nums) {
  const groups = new Map();
  nums.forEach((x, i) => {
    if (!groups.has(x)) groups.set(x, []);
    groups.get(x).push(i);
  });
  const result = new Array(nums.length).fill(0);
  for (const group of groups.values()) {
    const total = group.reduce((a, b) => a + b, 0);
    let left = 0;
    group.forEach((i, k) => {
      result[i] = i * k - left + (total - left - i) - i * (group.length - k - 1);
      left += i;
    });
  }
  return result;
}

module.exports = { distance };
