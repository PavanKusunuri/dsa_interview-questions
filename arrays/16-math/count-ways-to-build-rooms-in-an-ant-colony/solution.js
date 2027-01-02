const MOD = 1000000007;
// (a * b) % MOD without losing precision
const mulmod = (a, b) => (((a * (b >>> 16)) % MOD) * 65536 + a * (b & 65535)) % MOD;
function waysToBuildRooms(prevRoom) {
  const n = prevRoom.length;
  const children = prevRoom.map(() => []);
  for (let i = 1; i < n; i++) children[prevRoom[i]].push(i);
  const order = [0];
  for (const node of order) for (const child of children[node]) order.push(child);
  const size = new Array(n).fill(1);
  for (let i = n - 1; i > 0; i--) size[prevRoom[order[i]]] += size[order[i]];
  let top = 1;
  let bottom = 1;
  size.forEach((s, i) => {
    top = mulmod(top, i + 1);
    bottom = mulmod(bottom, s);
  });
  // Fermat: the inverse of bottom is bottom^(p - 2)
  let inverse = 1;
  for (let e = 1000000005, base = bottom; e; e >>= 1, base = mulmod(base, base)) {
    if (e & 1) inverse = mulmod(inverse, base);
  }
  return mulmod(top, inverse);
}

module.exports = { waysToBuildRooms };
