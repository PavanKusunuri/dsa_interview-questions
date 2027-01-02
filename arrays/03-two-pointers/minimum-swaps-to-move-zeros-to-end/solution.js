function minimumSwaps(nums) {
  const zeros = nums.filter((x) => !x).length;
  return nums.slice(0, nums.length - zeros).filter((x) => !x).length;
}

module.exports = { minimumSwaps };
