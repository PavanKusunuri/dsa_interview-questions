function checkArithmeticSubarrays(nums, l, r) {
  return l.map((start, q) => {
    const part = nums.slice(start, r[q] + 1).sort((a, b) => a - b);
    return part.every((x, i) => i < 2 || x - part[i - 1] === part[1] - part[0]);
  });
}

module.exports = { checkArithmeticSubarrays };
