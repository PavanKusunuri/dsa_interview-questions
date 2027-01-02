function sortTransformedArray(nums, a, b, c) {
  const values = nums.map((x) => a * x * x + b * x + c);
  let left = 0;
  let right = values.length - 1;
  const result = [];
  while (left <= right) {
    const takeLeft = a >= 0 ? values[left] >= values[right] : values[left] <= values[right];
    result.push(takeLeft ? values[left++] : values[right--]);
  }
  return a >= 0 ? result.reverse() : result;
}

module.exports = { sortTransformedArray };
