function waysToMakeFair(nums) {
  const left = [0, 0];
  const right = [0, 0];
  nums.forEach((x, i) => (right[i % 2] += x));
  let count = 0;
  nums.forEach((x, i) => {
    right[i % 2] -= x;
    if (left[0] + right[1] === left[1] + right[0]) count++;
    left[i % 2] += x;
  });
  return count;
}

module.exports = { waysToMakeFair };
