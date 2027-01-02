function sortArray(nums) {
  const n = nums.length;
  const moves = (target) => {
    const seen = new Array(n).fill(false);
    let total = 0;
    for (let i = 0; i < n; i++) {
      let length = 0;
      let hasGap = false;
      for (let j = i; !seen[j]; j = target(nums[j])) {
        seen[j] = true;
        if (nums[j] === 0) hasGap = true;
        length++;
      }
      if (length > 1) total += hasGap ? length - 1 : length + 1;
    }
    return total;
  };
  return Math.min(moves((v) => v), moves((v) => (v ? v - 1 : n - 1)));
}

module.exports = { sortArray };
