function binarySearchableNumbers(nums) {
  const smallestAfter = [...nums];
  for (let i = nums.length - 2; i >= 0; i--) smallestAfter[i] = Math.min(nums[i], smallestAfter[i + 1]);
  let largest = -Infinity;
  return nums.filter((x, i) => {
    largest = Math.max(largest, x);
    return x === largest && x === smallestAfter[i];
  }).length;
}

module.exports = { binarySearchableNumbers };
