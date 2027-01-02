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
function minOperations(nums, k) {
  const values = [...new Set(nums)].sort((a, b) => a - b);
  const size = values.length;
  const count = new Array(size + 1).fill(0);
  const total = new Array(size + 1).fill(0);
  const add = (i, step, value) => {
    for (; i <= size; i += i & -i) {
      count[i] += step;
      total[i] += value;
    }
  };
  let best = Infinity;
  let window = 0;
  const half = Math.ceil(k / 2);
  nums.forEach((x, i) => {
    add(lowerBound(values, x) + 1, 1, x);
    window += x;
    if (i >= k) {
      const old = nums[i - k];
      add(lowerBound(values, old) + 1, -1, -old);
      window -= old;
    }
    if (i < k - 1) return;
    let position = 0;
    let need = half;
    let below = 0;
    for (let step = 1 << (32 - Math.clz32(size)); step; step >>= 1) {
      if (position + step <= size && count[position + step] < need) {
        position += step;
        need -= count[position];
        below += total[position];
      }
    }
    const median = values[position];
    const lowSum = below + need * median;
    best = Math.min(best, median * half - lowSum + (window - lowSum) - median * (k - half));
  });
  return best;
}

module.exports = { minOperations };
