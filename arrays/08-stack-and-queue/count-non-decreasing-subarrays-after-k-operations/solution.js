function countNonDecreasingSubarrays(nums, k) {
  const a = [...nums].reverse();
  const window = [];
  let head = 0;
  let total = 0;
  let cost = 0;
  let left = 0;
  a.forEach((x, right) => {
    while (window.length > head && a[window[window.length - 1]] < x) {
      const i = window.pop();
      const start = window.length > head ? window[window.length - 1] : left - 1;
      cost += (i - start) * (x - a[i]);
    }
    window.push(right);
    while (cost > k) {
      cost -= a[window[head]] - a[left];
      if (window[head] === left) head++;
      left++;
    }
    total += right - left + 1;
  });
  return total;
}

module.exports = { countNonDecreasingSubarrays };
