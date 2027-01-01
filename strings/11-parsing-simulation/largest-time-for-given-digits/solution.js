function largestTimeFromDigits(arr) {
  let best = -1;
  for (let h = 0; h < 24; h++) {
    for (let m = 0; m < 60; m++) {
      const digits = [Math.floor(h / 10), h % 10, Math.floor(m / 10), m % 10];
      if (digits.sort().join('') === [...arr].sort().join('')) best = h * 60 + m;
    }
  }
  if (best < 0) return '';
  const pad = (n) => String(n).padStart(2, '0');
  return `${pad(Math.floor(best / 60))}:${pad(best % 60)}`;
}

module.exports = { largestTimeFromDigits };
