function beautifulSplits(nums) {
  const zFunction = (start) => {
    const size = nums.length - start;
    const z = new Array(size).fill(0);
    for (let i = 1, left = 0, right = 0; i < size; i++) {
      let length = i < right ? Math.min(right - i, z[i - left]) : 0;
      while (i + length < size && nums[start + length] === nums[start + i + length]) length++;
      z[i] = length;
      if (i + length > right) {
        left = i;
        right = i + length;
      }
    }
    return z;
  };
  const n = nums.length;
  const first = zFunction(0);
  let total = 0;
  for (let i = 1; i < n - 1; i++) {
    const tail = zFunction(i);
    const head = first[i] >= i;
    for (let j = i + 1; j < n; j++) if ((head && j >= 2 * i) || tail[j - i] >= j - i) total++;
  }
  return total;
}

module.exports = { beautifulSplits };
