function subStrHash(s, power, modulo, k, hashValue) {
  const p = BigInt(power);
  const m = BigInt(modulo);
  const value = (i) => BigInt(s.charCodeAt(i) - 96);
  let top = 1n;
  for (let i = 0; i < k; i++) top = (top * p) % m;
  let current = 0n;
  let start = 0;
  for (let i = s.length - 1; i >= 0; i--) {
    current = (current * p + value(i)) % m;
    if (i + k < s.length) current = (((current - value(i + k) * top) % m) + m) % m;
    if (i + k <= s.length && current === BigInt(hashValue)) start = i;
  }
  return s.slice(start, start + k);
}

module.exports = { subStrHash };
