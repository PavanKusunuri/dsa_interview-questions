function smallestNumberWithProduct(num, t) {
  const need = [2, 3, 5, 7].map((p) => {
    let e = 0;
    while (t % p === 0) {
      t /= p;
      e++;
    }
    return e;
  });
  if (t > 1) return '-1';
  const gives = [
    [0, 0, 0, 0], [0, 0, 0, 0], [1, 0, 0, 0], [0, 1, 0, 0], [2, 0, 0, 0],
    [0, 0, 1, 0], [1, 1, 0, 0], [0, 0, 0, 1], [3, 0, 0, 0], [0, 2, 0, 0],
  ];
  const minus = (left, d) => left.map((x, i) => Math.max(0, x - gives[d][i]));
  const fewest = ([a, b, c, d]) => {
    const rest = a % 3;
    const odd = b % 2;
    const extra = rest === 0 ? odd : rest === 1 ? 1 : 1 + odd;
    return c + d + Math.floor(a / 3) + Math.floor(b / 2) + extra;
  };
  const smallest = (left, length) => {
    const result = [];
    for (let remaining = length - 1; remaining >= 0; remaining--) {
      for (let d = 1; d < 10; d++) {
        const after = minus(left, d);
        if (fewest(after) <= remaining) {
          result.push(d);
          left = after;
          break;
        }
      }
    }
    return result.join('');
  };
  const n = num.length;
  let zero = num.indexOf('0');
  if (zero < 0) zero = n;
  const prefix = [need];
  for (let i = 0; i < zero; i++) prefix.push(minus(prefix[i], Number(num[i])));
  if (zero === n && prefix[n].every((x) => x === 0)) return num;
  for (let i = Math.min(zero, n - 1); i >= 0; i--) {
    for (let d = Number(num[i]) + 1; d < 10; d++) {
      const left = minus(prefix[i], d);
      if (fewest(left) <= n - 1 - i) return num.slice(0, i) + d + smallest(left, n - 1 - i);
    }
  }
  return smallest(need, Math.max(n + 1, fewest(need)));
}

module.exports = { smallestNumberWithProduct };
