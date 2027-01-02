function maxScoreIndices(nums) {
  let score = nums.reduce((a, b) => a + b, 0);
  let best = score;
  let result = [0];
  nums.forEach((x, i) => {
    score += x === 0 ? 1 : -1;
    if (score > best) {
      best = score;
      result = [i + 1];
    } else if (score === best) result.push(i + 1);
  });
  return result;
}

module.exports = { maxScoreIndices };
