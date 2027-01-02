// first index whose value is >= x
const lowerBound = (a, x) => {
  let low = 0;
  let high = a.length;
  while (low < high) {
    const mid = (low + high) >> 1;
    if (a[mid] < x) low = mid + 1;
    else high = mid;
  }
  return low;
};
function maximumCount(nums, queries) {
  const limit = 100000;
  const prime = new Array(limit + 1).fill(true);
  prime[0] = prime[1] = false;
  for (let p = 2; p * p <= limit; p++) {
    if (prime[p]) for (let m = p * p; m <= limit; m += p) prime[m] = false;
  }
  const n = nums.length;
  const values = [...nums];
  const best = new Array(4 * n).fill(0);
  const added = new Array(4 * n).fill(0);
  const update = (node, low, high, left, right, change) => {
    if (right < low || high < left) return;
    if (left <= low && high <= right) {
      added[node] += change;
      best[node] += change;
      return;
    }
    const mid = (low + high) >> 1;
    update(2 * node, low, mid, left, right, change);
    update(2 * node + 1, mid + 1, high, left, right, change);
    best[node] = added[node] + Math.max(best[2 * node], best[2 * node + 1]);
  };
  const places = new Map();
  const list = (p) => {
    if (!places.has(p)) places.set(p, []);
    return places.get(p);
  };
  values.forEach((x, i) => prime[x] && list(x).push(i));
  let distinct = 0;
  const count = (p, sign) => {
    const where = places.get(p);
    if (!where || !where.length) return;
    distinct += sign;
    const first = where[0];
    const last = where[where.length - 1];
    if (first < last) update(1, 1, n - 1, first + 1, last, sign);
  };
  for (const p of places.keys()) count(p, 1);
  return queries.map(([i, value]) => {
    const old = values[i];
    if (old !== value) {
      if (prime[old]) {
        count(old, -1);
        const where = places.get(old);
        where.splice(lowerBound(where, i), 1);
        count(old, 1);
      }
      values[i] = value;
      if (prime[value]) {
        count(value, -1);
        const where = list(value);
        where.splice(lowerBound(where, i), 0, i);
        count(value, 1);
      }
    }
    return distinct + best[1];
  });
}

module.exports = { maximumCount };
