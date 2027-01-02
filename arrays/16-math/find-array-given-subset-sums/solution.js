function recoverArray(n, sums) {
  let list = [...sums].sort((a, b) => a - b);
  const result = [];
  for (let step = 0; step < n; step++) {
    const d = list[1] - list[0];
    const left = new Map();
    for (const x of list) left.set(x, (left.get(x) ?? 0) + 1);
    const low = [];
    const high = [];
    for (const x of list) {
      if (!left.get(x)) continue;
      left.set(x, left.get(x) - 1);
      left.set(x + d, left.get(x + d) - 1);
      low.push(x);
      high.push(x + d);
    }
    if (low.includes(0)) {
      result.push(d);
      list = low;
    } else {
      result.push(-d);
      list = high;
    }
  }
  return result;
}

module.exports = { recoverArray };
