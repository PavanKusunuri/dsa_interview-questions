function longestAlternating(nums) {
  let best = 1;
  let before = null;
  let [up, down, keptUp, keptDown] = [1, 1, 1, 1];
  for (let i = 1; i < nums.length; i++) {
    const a = nums[i - 1];
    const b = nums[i];
    const newUp = b > a ? down + 1 : 1;
    const newDown = b < a ? up + 1 : 1;
    let cutUp = b > a ? keptDown + 1 : 1;
    let cutDown = b < a ? keptUp + 1 : 1;
    if (before) {
      const [c, oldUp, oldDown] = before;
      if (b > c) cutUp = Math.max(cutUp, oldDown + 1);
      if (b < c) cutDown = Math.max(cutDown, oldUp + 1);
    }
    before = [a, up, down];
    [up, down, keptUp, keptDown] = [newUp, newDown, cutUp, cutDown];
    best = Math.max(best, up, down, keptUp, keptDown);
  }
  return best;
}

module.exports = { longestAlternating };
