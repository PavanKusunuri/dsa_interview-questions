function countOfPeaks(nums, queries) {
  const n = nums.length;
  const a = [...nums];
  const count = new Array(n + 1).fill(0);
  const gaps = new Array(n + 1).fill(0);
  const value = new Array(n).fill(0);
  const isPeak = new Array(n).fill(false);
  const add = (tree, i, change) => {
    for (i++; i <= n; i += i & -i) tree[i] += change;
  };
  // sum over positions 0..i
  const prefix = (tree, i) => {
    let total = 0;
    for (i++; i > 0; i &= i - 1) total += tree[i];
    return total;
  };
  const kth = (k) => {
    let position = 0;
    for (let step = 1 << (32 - Math.clz32(n)); step; step >>= 1) {
      if (position + step <= n && count[position + step] < k) {
        position += step;
        k -= count[position];
      }
    }
    return position < n ? position : -1;
  };
  const before = (p) => {
    const k = prefix(count, p - 1);
    return k ? kth(k) : -1;
  };
  const after = (p) => kth(prefix(count, p) + 1);
  const pairs = (d) => (d * (d - 1)) / 2;
  const store = (p) => {
    const previous = before(p);
    const next = previous < 0 ? 0 : pairs(p - previous);
    add(gaps, p, next - value[p]);
    value[p] = next;
  };
  const refresh = (p) => {
    const peak = p > 0 && p < n - 1 && a[p - 1] < a[p] && a[p] > a[p + 1];
    if (peak === isPeak[p]) return;
    isPeak[p] = peak;
    add(count, p, peak ? 1 : -1);
    if (peak) store(p);
    else {
      add(gaps, p, -value[p]);
      value[p] = 0;
    }
    const following = after(p);
    if (following >= 0) store(following);
  };
  for (let p = 0; p < n; p++) refresh(p);
  const result = [];
  for (const [kind, x, y] of queries) {
    if (kind === 2) {
      a[x] = y;
      for (const p of [x - 1, x, x + 1]) if (p >= 0 && p < n) refresh(p);
      continue;
    }
    const first = after(x);
    if (first < 0 || first >= y) {
      result.push(0);
      continue;
    }
    const last = before(y);
    const inside = prefix(gaps, last) - prefix(gaps, first);
    result.push(pairs(y - x) - inside - pairs(first - x) - pairs(y - last));
  }
  return result;
}

module.exports = { countOfPeaks };
