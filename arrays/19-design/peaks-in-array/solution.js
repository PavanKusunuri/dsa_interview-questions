function countOfPeaks(nums, queries) {
  const a = [...nums];
  const n = a.length;
  const tree = new Array(n + 1).fill(0);
  const flag = new Array(n).fill(0);
  const refresh = (i) => {
    if (i <= 0 || i >= n - 1) return;
    const peak = a[i] > a[i - 1] && a[i] > a[i + 1] ? 1 : 0;
    const change = peak - flag[i];
    flag[i] = peak;
    for (let j = i + 1; change && j <= n; j += j & -j) tree[j] += change;
  };
  const prefix = (i) => {
    let total = 0;
    for (; i > 0; i &= i - 1) total += tree[i];
    return total;
  };
  for (let i = 0; i < n; i++) refresh(i);
  const result = [];
  for (const [kind, x, y] of queries) {
    if (kind === 1) result.push(y - x > 1 ? prefix(y) - prefix(x + 1) : 0);
    else {
      a[x] = y;
      for (const i of [x - 1, x, x + 1]) refresh(i);
    }
  }
  return result;
}

module.exports = { countOfPeaks };
