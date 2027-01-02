function maximumSum(nums, m, l, r) {
  const n = nums.length;
  const prefix = [0];
  for (const x of nums) prefix.push(prefix[prefix.length - 1] + x);
  const base = n + 1;
  // best (value - penalty * used, used), preferring fewer subarrays
  const sweep = (penalty) => {
    const score = new Array(n + 1).fill(0);
    const window = [];
    let head = 0;
    for (let i = 1; i <= n; i++) {
      const j = i - l;
      if (j >= 0) {
        const key = score[j] - prefix[j] * base;
        while (window.length > head && window[window.length - 1][1] <= key) window.pop();
        window.push([j, key]);
      }
      while (window.length > head && window[head][0] < i - r) head++;
      score[i] = score[i - 1];
      if (window.length > head) score[i] = Math.max(score[i], window[head][1] + (prefix[i] - penalty) * base - 1);
    }
    const used = (base - (score[n] % base)) % base;
    return [(score[n] + used) / base, used];
  };
  let single = -Infinity;
  const starts = [];
  let head = 0;
  for (let i = l; i <= n; i++) {
    while (starts.length > head && prefix[starts[starts.length - 1]] >= prefix[i - l]) starts.pop();
    starts.push(i - l);
    if (starts[head] < i - r) head++;
    single = Math.max(single, prefix[i] - prefix[starts[head]]);
  }
  if (single <= 0) return single;
  const [value, used] = sweep(0);
  if (used <= m) return value;
  let low = 1;
  let high = 1e10;
  while (low < high) {
    const mid = Math.floor((low + high) / 2);
    if (sweep(mid)[1] <= m) high = mid;
    else low = mid + 1;
  }
  return sweep(low)[0] + low * m;
}

module.exports = { maximumSum };
