function predictTheWinner(nums) {
  const best = [...nums];
  for (let length = 1; length < nums.length; length++) {
    for (let i = 0; i + length < nums.length; i++) {
      best[i] = Math.max(nums[i] - best[i + 1], nums[i + length] - best[i]);
    }
  }
  return best[0] >= 0;
}

module.exports = { predictTheWinner };
