// first index whose value is > x
const upperBound = (a, x) => {
  let low = 0;
  let high = a.length;
  while (low < high) {
    const mid = (low + high) >> 1;
    if (a[mid] <= x) low = mid + 1;
    else high = mid;
  }
  return low;
};
function countArrays(digitSum) {
  const MOD = 1000000007;
  const groups = new Map();
  for (let v = 0; v <= 5000; v++) {
    const s = [...String(v)].reduce((total, d) => total + Number(d), 0);
    if (!groups.has(s)) groups.set(s, []);
    groups.get(s).push(v);
  }
  let values = [0];
  let ways = [1];
  for (const s of digitSum) {
    const now = groups.get(s) ?? [];
    const prefix = [0];
    for (const w of ways) prefix.push((prefix[prefix.length - 1] + w) % MOD);
    ways = now.map((v) => prefix[upperBound(values, v)]);
    values = now;
    if (!values.length) return 0;
  }
  return ways.reduce((a, b) => (a + b) % MOD, 0);
}

module.exports = { countArrays };
