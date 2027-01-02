function rearrangeArray(nums) {
  const result = new Array(nums.length);
  let positive = 0;
  let negative = 1;
  for (const x of nums) {
    if (x > 0) {
      result[positive] = x;
      positive += 2;
    } else {
      result[negative] = x;
      negative += 2;
    }
  }
  return result;
}

module.exports = { rearrangeArray };
