const MOD = 1000000007;
// (a * b) % MOD without losing precision
const mulmod = (a, b) => (((a * (b >>> 16)) % MOD) * 65536 + a * (b & 65535)) % MOD;
function queryConversions(conversions, queries) {
  const graph = new Map();
  for (const [source, target, factor] of conversions) {
    if (!graph.has(source)) graph.set(source, []);
    graph.get(source).push([target, factor]);
  }
  const value = new Map([[0, 1]]);
  const order = [0];
  for (const node of order) {
    for (const [other, factor] of graph.get(node) ?? []) {
      value.set(other, mulmod(value.get(node), factor));
      order.push(other);
    }
  }
  const inverse = (x) => {
    let result = 1;
    for (let base = x, e = MOD - 2; e; e >>= 1) {
      if (e & 1) result = mulmod(result, base);
      base = mulmod(base, base);
    }
    return result;
  };
  return queries.map(([a, b]) => mulmod(value.get(b), inverse(value.get(a))));
}

module.exports = { queryConversions };
