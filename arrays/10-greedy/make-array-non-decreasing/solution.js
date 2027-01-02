function maximumPossibleSize(nums) {
  let count = 0;
  let last = 0;
  for (const x of nums) {
    if (x >= last) {
      count++;
      last = x;
    }
  }
  return count;
}

module.exports = { maximumPossibleSize };
