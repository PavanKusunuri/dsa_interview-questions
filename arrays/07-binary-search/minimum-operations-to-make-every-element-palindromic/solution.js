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
function minOperations(nums) {
  const parity = [[], []];
  for (let half = 1; half < 100000; half++) {
    const s = String(half);
    const back = [...s].reverse().join('');
    for (const p of [Number(s + back.slice(1)), Number(s + back)]) parity[p % 2].push(p);
  }
  for (const list of parity) list.sort((a, b) => a - b);
  return nums.reduce((total, x) => {
    const options = parity[x % 2];
    const i = lowerBound(options, x);
    const near = options.slice(Math.max(i - 1, 0), i + 1).map((p) => Math.abs(p - x));
    return total + Math.min(...near) / 2;
  }, 0);
}

module.exports = { minOperations };
