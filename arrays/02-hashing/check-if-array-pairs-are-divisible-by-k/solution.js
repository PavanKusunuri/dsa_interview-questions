function canArrange(arr, k) {
  const count = new Array(k).fill(0);
  for (const x of arr) count[((x % k) + k) % k]++;
  if (count[0] % 2) return false;
  for (let r = 1; r < k; r++) if (count[r] !== count[k - r]) return false;
  return true;
}

module.exports = { canArrange };
