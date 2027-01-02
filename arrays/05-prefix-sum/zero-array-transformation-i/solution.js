function isZeroArray(nums, queries) {
  const difference = new Array(nums.length + 1).fill(0);
  for (const [left, right] of queries) {
    difference[left]++;
    difference[right + 1]--;
  }
  let cover = 0;
  return nums.every((x, i) => x <= (cover += difference[i]));
}

module.exports = { isZeroArray };
