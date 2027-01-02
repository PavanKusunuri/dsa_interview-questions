function rob(nums, colors) {
  let take = 0;
  let skip = 0;
  nums.forEach((x, i) => {
    const best = Math.max(take, skip);
    take = x + (colors[i] === colors[i - 1] ? skip : best);
    skip = best;
  });
  return Math.max(take, skip);
}

module.exports = { rob };
