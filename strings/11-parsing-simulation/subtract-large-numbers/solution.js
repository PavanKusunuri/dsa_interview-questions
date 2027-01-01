function subtractStrings(a, b) {
  let sign = '';
  if (a.length < b.length || (a.length === b.length && a < b)) {
    [a, b] = [b, a];
    sign = '-';
  }
  b = b.padStart(a.length, '0');
  let borrow = 0;
  let out = '';
  for (let i = a.length - 1; i >= 0; i--) {
    const d = Number(a[i]) - Number(b[i]) - borrow;
    borrow = d < 0 ? 1 : 0;
    out = (d + 10) % 10 + out;
  }
  return sign + (out.replace(/^0+/, '') || '0');
}

module.exports = { subtractStrings };
