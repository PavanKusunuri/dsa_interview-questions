function maxLength(ribbons, k) {
  let low = 0;
  let high = ribbons.reduce((a, b) => Math.max(a, b));
  while (low < high) {
    const mid = Math.ceil((low + high) / 2);
    if (ribbons.reduce((total, r) => total + Math.floor(r / mid), 0) >= k) low = mid;
    else high = mid - 1;
  }
  return low;
}

module.exports = { maxLength };
