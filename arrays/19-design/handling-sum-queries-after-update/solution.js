function handleQuery(nums1, nums2, queries) {
  const n = nums1.length;
  const ones = new Array(4 * n).fill(0);
  const pending = new Array(4 * n).fill(false);
  const build = (node, low, high) => {
    if (low === high) {
      ones[node] = nums1[low];
      return;
    }
    const mid = (low + high) >> 1;
    build(2 * node, low, mid);
    build(2 * node + 1, mid + 1, high);
    ones[node] = ones[2 * node] + ones[2 * node + 1];
  };
  const apply = (node, size) => {
    ones[node] = size - ones[node];
    pending[node] = !pending[node];
  };
  const flip = (node, low, high, left, right) => {
    if (right < low || high < left) return;
    if (left <= low && high <= right) {
      apply(node, high - low + 1);
      return;
    }
    const mid = (low + high) >> 1;
    if (pending[node]) {
      apply(2 * node, mid - low + 1);
      apply(2 * node + 1, high - mid);
      pending[node] = false;
    }
    flip(2 * node, low, mid, left, right);
    flip(2 * node + 1, mid + 1, high, left, right);
    ones[node] = ones[2 * node] + ones[2 * node + 1];
  };
  build(1, 0, n - 1);
  let total = nums2.reduce((a, b) => a + b, 0);
  const result = [];
  for (const [kind, a, b] of queries) {
    if (kind === 1) flip(1, 0, n - 1, a, b);
    else if (kind === 2) total += a * ones[1];
    else result.push(total);
  }
  return result;
}

module.exports = { handleQuery };
