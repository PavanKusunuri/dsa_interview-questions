function maximumSubarrayXor(nums, queries) {
  let score = nums;
  const best = [nums];
  for (let length = 1; length < nums.length; length++) {
    score = score.slice(1).map((b, i) => score[i] ^ b);
    const previous = best[best.length - 1];
    best.push(score.map((s, i) => Math.max(s, previous[i], previous[i + 1])));
  }
  return queries.map(([l, r]) => best[r - l][l]);
}

module.exports = { maximumSubarrayXor };
