function longestArithSeqLength(nums) {
  const ending = [];
  let best = 1;
  nums.forEach((x, i) => {
    const chains = new Map();
    for (let j = 0; j < i; j++) {
      const d = x - nums[j];
      const length = (ending[j].get(d) ?? 1) + 1;
      chains.set(d, length);
      best = Math.max(best, length);
    }
    ending.push(chains);
  });
  return best;
}

module.exports = { longestArithSeqLength };
