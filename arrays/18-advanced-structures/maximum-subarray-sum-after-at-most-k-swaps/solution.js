function maxSum(nums, k) {
  const n = nums.length;
  const order = [...nums.keys()].sort((a, b) => nums[a] - nums[b]);
  const rank = new Array(n);
  order.forEach((i, position) => (rank[i] = position + 1));
  const ordered = order.map((i) => nums[i]);
  const prefix = [0];
  for (const x of ordered) prefix.push(prefix[prefix.length - 1] + x);
  const count = new Int32Array(n + 1);
  const total = new Float64Array(n + 1);
  const top = 1 << (31 - Math.clz32(n));
  let best = -Infinity;
  for (let left = 0; left < n; left++) {
    count.fill(0);
    total.fill(0);
    let inside = 0;
    for (let right = left; right < n; right++) {
      for (let i = rank[right]; i <= n; i += i & -i) {
        count[i]++;
        total[i] += nums[right];
      }
      inside += nums[right];
      const size = right - left + 1;
      let value = inside;
      if (k) {
        value = prefix[n] - prefix[n - size];
        if (k <= size && k <= n - size) {
          let position = 0;
          let below = 0;
          let j = k;
          for (let step = top; step; step >>= 1) {
            const node = position + step;
            if (node <= n && count[node] < j) {
              position = node;
              j -= count[node];
              below += total[node];
            }
          }
          const low = ordered[position];
          position = 0;
          let smaller = 0;
          j = n - size - k + 1;
          for (let step = top; step; step >>= 1) {
            const node = position + step;
            if (node > n) continue;
            const outside = (node & -node) - count[node];
            if (outside < j) {
              smaller += prefix[node] - prefix[node - (node & -node)] - total[node];
              position = node;
              j -= outside;
            }
          }
          const high = ordered[position];
          if (high > low) value = inside - below - low + (prefix[n] - inside - smaller);
        }
      }
      best = Math.max(best, value);
    }
  }
  return best;
}

module.exports = { maxSum };
