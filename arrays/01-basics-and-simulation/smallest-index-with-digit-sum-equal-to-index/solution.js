function smallestIndex(nums) {
  return nums.findIndex((x, i) => [...String(x)].reduce((a, d) => a + Number(d), 0) === i);
}

module.exports = { smallestIndex };
