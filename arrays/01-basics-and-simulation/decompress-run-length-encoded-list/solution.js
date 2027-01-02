function decompressRLElist(nums) {
  const result = [];
  for (let i = 0; i < nums.length; i += 2) {
    for (let k = 0; k < nums[i]; k++) result.push(nums[i + 1]);
  }
  return result;
}

module.exports = { decompressRLElist };
