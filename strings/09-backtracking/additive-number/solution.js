function isAdditiveNumber(num) {
  const n = num.length;
  for (let i = 1; i < n; i++) {
    for (let j = i + 1; j < n; j++) {
      const a = num.slice(0, i);
      const b = num.slice(i, j);
      if ((a.length > 1 && a[0] === '0') || (b.length > 1 && b[0] === '0')) continue;
      let x = BigInt(a);
      let y = BigInt(b);
      let k = j;
      while (k < n) {
        [x, y] = [y, x + y];
        const text = String(y);
        if (!num.startsWith(text, k)) break;
        k += text.length;
      }
      if (k === n) return true;
    }
  }
  return false;
}

module.exports = { isAdditiveNumber };
