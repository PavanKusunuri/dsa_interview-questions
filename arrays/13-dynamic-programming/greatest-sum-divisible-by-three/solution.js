function maxSumDivThree(nums) {
  const best = [0, -Infinity, -Infinity];
  for (const x of nums) {
    for (const total of [...best]) {
      const candidate = total + x;
      if (candidate > -Infinity) best[candidate % 3] = Math.max(best[candidate % 3], candidate);
    }
  }
  return best[0];
}

module.exports = { maxSumDivThree };
