function maximumSum(nums, m, l, r) {
  const n = nums.length;
  const prefix = [0];
  for (const x of nums) prefix.push(prefix[prefix.length - 1] + x);
  let previous = new Array(n + 1).fill(0);
  let best = -Infinity;
  for (let used = 0; used < m; used++) {
    const current = new Array(n + 1).fill(-Infinity);
    const window = [];
    let head = 0;
    for (let i = 1; i <= n; i++) {
      const j = i - l;
      if (j >= 0) {
        const key = previous[j] - prefix[j];
        while (window.length > head && window[window.length - 1][1] <= key) window.pop();
        window.push([j, key]);
      }
      while (window.length > head && window[head][0] < i - r) head++;
      current[i] = current[i - 1];
      if (window.length > head) current[i] = Math.max(current[i], window[head][1] + prefix[i]);
    }
    best = Math.max(best, current[n]);
    previous = current;
  }
  return best;
}

module.exports = { maximumSum };
