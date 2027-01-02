function constrainedSubsetSum(nums, k) {
  const best = new Array(nums.length);
  const window = [];
  let head = 0;
  let result = -Infinity;
  nums.forEach((x, i) => {
    if (head < window.length && window[head] < i - k) head++;
    best[i] = x + Math.max(0, head < window.length ? best[window[head]] : 0);
    while (window.length > head && best[window[window.length - 1]] <= best[i]) window.pop();
    window.push(i);
    result = Math.max(result, best[i]);
  });
  return result;
}

module.exports = { constrainedSubsetSum };
