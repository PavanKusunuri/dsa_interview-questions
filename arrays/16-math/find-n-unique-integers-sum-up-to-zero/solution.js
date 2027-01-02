function sumZero(n) {
  const half = Array.from({ length: Math.floor(n / 2) }, (_, i) => i + 1);
  return [...half, ...half.map((k) => -k), ...(n % 2 ? [0] : [])];
}

module.exports = { sumZero };
