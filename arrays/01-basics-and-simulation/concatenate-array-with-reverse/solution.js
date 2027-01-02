function concatWithReverse(nums) {
  return [...nums, ...[...nums].reverse()];
}

module.exports = { concatWithReverse };
