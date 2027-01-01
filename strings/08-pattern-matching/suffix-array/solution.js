function suffixArray(s) {
  const n = s.length;
  let rank = [...s].map((c) => c.charCodeAt(0));
  const order = [...Array(n).keys()];
  for (let k = 1; n > 1; k *= 2) {
    const second = (i) => (i + k < n ? rank[i + k] : -1);
    const compare = (a, b) => rank[a] - rank[b] || second(a) - second(b);
    order.sort(compare);
    const next = new Array(n).fill(0);
    for (let i = 1; i < n; i++) {
      next[order[i]] = next[order[i - 1]] + (compare(order[i - 1], order[i]) ? 1 : 0);
    }
    rank = next;
    if (rank[order[n - 1]] === n - 1) break;
  }
  return order;
}

module.exports = { suffixArray };
