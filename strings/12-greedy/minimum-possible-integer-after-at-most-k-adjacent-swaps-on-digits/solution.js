function minInteger(num, k) {
  const n = num.length;
  const tree = new Array(n + 1).fill(0);
  const removedBefore = (i) => {
    let total = 0;
    for (; i > 0; i &= i - 1) total += tree[i];
    return total;
  };
  const positions = Array.from({ length: 10 }, () => []);
  const head = new Array(10).fill(0);
  for (let i = 0; i < n; i++) positions[Number(num[i])].push(i);
  let result = '';
  for (let step = 0; step < n; step++) {
    for (let d = 0; d < 10; d++) {
      if (head[d] === positions[d].length) continue;
      const index = positions[d][head[d]];
      const cost = index - removedBefore(index);
      if (cost <= k) {
        k -= cost;
        head[d]++;
        result += d;
        for (let i = index + 1; i <= n; i += i & -i) tree[i]++;
        break;
      }
    }
  }
  return result;
}

module.exports = { minInteger };
