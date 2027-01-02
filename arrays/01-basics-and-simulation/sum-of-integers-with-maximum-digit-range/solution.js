function maxDigitRange(nums) {
  const spread = nums.map((x) => {
    const digits = [...String(x)].map(Number);
    return Math.max(...digits) - Math.min(...digits);
  });
  const widest = Math.max(...spread);
  return nums.reduce((total, x, i) => (spread[i] === widest ? total + x : total), 0);
}

module.exports = { maxDigitRange };
