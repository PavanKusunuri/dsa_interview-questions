function decrypt(code, k) {
  const n = code.length;
  const size = Math.abs(k);
  const start = k > 0 ? 1 : n + k;
  let total = 0;
  for (let i = 0; i < size; i++) total += code[(start + i) % n];
  return code.map((_, i) => {
    const value = total;
    total += code[(start + i + size) % n] - code[(start + i) % n];
    return value;
  });
}

module.exports = { decrypt };
