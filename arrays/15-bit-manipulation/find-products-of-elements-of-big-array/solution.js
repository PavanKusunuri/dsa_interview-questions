function findProductsOfElements(queries) {
  const exponents = (k) => {
    const bits = [];
    let ones = 0n;
    let positionSum = 0n;
    let total = 0n;
    for (let b = 50n; b >= 0n; b--) {
      const size = 1n << b;
      const half = size >> 1n;
      const count = ones * size + b * half;
      if (count > k) continue;
      k -= count;
      total += positionSum * size + ((b * (b - 1n)) / 2n) * half;
      bits.push(b);
      ones++;
      positionSum += b;
    }
    for (let i = 0; i < Number(k); i++) total += bits[bits.length - 1 - i];
    return total;
  };
  return queries.map(([from, to, mod]) => {
    const m = BigInt(mod);
    let e = exponents(BigInt(to) + 1n) - exponents(BigInt(from));
    let base = 2n % m;
    let result = 1n % m;
    for (; e > 0n; e >>= 1n) {
      if (e & 1n) result = (result * base) % m;
      base = (base * base) % m;
    }
    return Number(result);
  });
}

module.exports = { findProductsOfElements };
