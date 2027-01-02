function popcountDepth(nums, queries) {
  const n = nums.length;
  const trees = Array.from({ length: 6 }, () => new Array(n + 1).fill(0));
  const depth = (x) => {
    let d = 0;
    while (x > 1) {
      x = [...x.toString(2)].filter((bit) => bit === '1').length;
      d++;
    }
    return d;
  };
  const add = (d, i, change) => {
    for (i++; i <= n; i += i & -i) trees[d][i] += change;
  };
  const prefix = (d, i) => {
    let total = 0;
    for (; i > 0; i &= i - 1) total += trees[d][i];
    return total;
  };
  const current = nums.map(depth);
  current.forEach((d, i) => add(d, i, 1));
  const result = [];
  for (const [type, a, b, k] of queries) {
    if (type === 1) result.push(prefix(k, b + 1) - prefix(k, a));
    else {
      add(current[a], a, -1);
      current[a] = depth(b);
      add(current[a], a, 1);
    }
  }
  return result;
}

module.exports = { popcountDepth };
