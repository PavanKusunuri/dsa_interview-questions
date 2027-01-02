function maxSumTwoNoOverlap(nums, firstLen, secondLen) {
  const prefix = [0];
  for (const x of nums) prefix.push(prefix[prefix.length - 1] + x);
  const bestOrder = (a, b) => {
    let best = 0;
    let left = 0;
    for (let end = a + b; end <= nums.length; end++) {
      left = Math.max(left, prefix[end - b] - prefix[end - b - a]);
      best = Math.max(best, left + prefix[end] - prefix[end - b]);
    }
    return best;
  };
  return Math.max(bestOrder(firstLen, secondLen), bestOrder(secondLen, firstLen));
}

module.exports = { maxSumTwoNoOverlap };
