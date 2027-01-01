function minimumString(a, b, c) {
  const merge = (x, y) => {
    if (x.includes(y)) return x;
    for (let k = Math.min(x.length, y.length); k > 0; k--) {
      if (x.endsWith(y.slice(0, k))) return x + y.slice(k);
    }
    return x + y;
  };
  const orders = [[a, b, c], [a, c, b], [b, a, c], [b, c, a], [c, a, b], [c, b, a]];
  return orders
    .map(([x, y, z]) => merge(merge(x, y), z))
    .sort((x, y) => x.length - y.length || (x < y ? -1 : x > y ? 1 : 0))[0];
}

module.exports = { minimumString };
