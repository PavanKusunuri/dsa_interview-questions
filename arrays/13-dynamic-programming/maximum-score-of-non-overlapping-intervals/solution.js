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
function maximumWeight(intervals) {
  const order = intervals.map(([l, r, w], i) => [r, l, w, i]).sort((a, b) => a[0] - b[0] || a[1] - b[1]);
  const ends = order.map((item) => item[0]);
  const compare = (a, b) => {
    if (a[0] !== b[0]) return a[0] - b[0];
    for (let i = 0; i < Math.min(a[1].length, b[1].length); i++) {
      if (a[1][i] !== b[1][i]) return a[1][i] - b[1][i];
    }
    return a[1].length - b[1].length;
  };
  const smaller = (a, b) => (compare(a, b) <= 0 ? a : b);
  let table = new Array(order.length + 1).fill([0, []]);
  for (let round = 0; round < 4; round++) {
    const grown = [[0, []]];
    order.forEach(([, left, weight, index], at) => {
      const [score, chosen] = table[lowerBound(ends, left)];
      const take = [score - weight, [...chosen, index].sort((a, b) => a - b)];
      grown.push(smaller(smaller(grown[grown.length - 1], take), table[at + 1]));
    });
    table = grown;
  }
  return table[table.length - 1][1];
}

module.exports = { maximumWeight };
