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
function numberOfAlternatingGroups(colors, queries) {
  const n = colors.length;
  const color = [...colors];
  const count = new Array(n + 1).fill(0);
  const total = new Array(n + 1).fill(0);
  const breaks = [];
  const run = (length, sign) => {
    for (let i = length; i <= n; i += i & -i) {
      count[i] += sign;
      total[i] += sign * length;
    }
  };
  const gap = (a, b) => ((b - a - 1 + n) % n) + 1;
  const refresh = (p) => {
    const broken = color[p] === color[(p + 1) % n];
    const at = lowerBound(breaks, p);
    if (broken === (breaks[at] === p)) return;
    if (!broken) breaks.splice(at, 1);
    const sign = broken ? 1 : -1;
    if (!breaks.length) run(n, sign);
    else {
      const a = breaks[(at - 1 + breaks.length) % breaks.length];
      const b = breaks[at % breaks.length];
      run(gap(a, b), -sign);
      run(gap(a, p), sign);
      run(gap(p, b), sign);
    }
    if (broken) breaks.splice(at, 0, p);
  };
  const query = (size) => {
    if (!breaks.length) return n;
    let number = 0;
    let length = 0;
    for (const [sign, start] of [[1, n], [-1, size - 1]]) {
      for (let i = start; i > 0; i &= i - 1) {
        number += sign * count[i];
        length += sign * total[i];
      }
    }
    return length - (size - 1) * number;
  };
  for (let p = 0; p < n; p++) refresh(p);
  const result = [];
  for (const [type, x, y] of queries) {
    if (type === 1) result.push(query(x));
    else {
      color[x] = y;
      refresh((x - 1 + n) % n);
      refresh(x);
    }
  }
  return result;
}

module.exports = { numberOfAlternatingGroups };
