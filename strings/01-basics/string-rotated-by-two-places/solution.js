function isRotatedByTwo(a, b) {
  if (a.length !== b.length) return false;
  const shift = a.length ? 2 % a.length : 0;
  const left = a.slice(shift) + a.slice(0, shift);
  const right = a.slice(a.length - shift) + a.slice(0, a.length - shift);
  return b === left || b === right;
}

module.exports = { isRotatedByTwo };
