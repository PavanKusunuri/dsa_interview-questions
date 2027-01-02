function findBestValue(arr, target) {
  const s = [...arr].sort((a, b) => a - b);
  let left = target;
  for (let i = 0; i < s.length; i++) {
    const share = left / (s.length - i);
    if (s[i] >= share) return Math.ceil(share - 0.5);
    left -= s[i];
  }
  return s[s.length - 1];
}

module.exports = { findBestValue };
