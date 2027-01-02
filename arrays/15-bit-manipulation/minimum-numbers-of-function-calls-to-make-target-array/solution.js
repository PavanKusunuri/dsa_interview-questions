function minOperations(nums) {
  let increments = 0;
  let longest = 1;
  for (const x of nums) {
    const bits = x.toString(2);
    increments += bits.split('1').length - 1;
    longest = Math.max(longest, bits.length);
  }
  return increments + longest - 1;
}

module.exports = { minOperations };
