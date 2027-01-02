function maxResult(nums, k) {
  const score = [nums[0]];
  const window = [0];
  let head = 0;
  for (let i = 1; i < nums.length; i++) {
    if (window[head] < i - k) head++;
    score[i] = nums[i] + score[window[head]];
    while (window.length > head && score[window[window.length - 1]] <= score[i]) window.pop();
    window.push(i);
  }
  return score[nums.length - 1];
}

module.exports = { maxResult };
