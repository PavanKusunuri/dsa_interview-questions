function countStableSubarrays(capacity) {
  const prefix = [0];
  for (const x of capacity) prefix.push(prefix[prefix.length - 1] + x);
  const waiting = new Map();
  let total = 0;
  for (let r = 2; r < capacity.length; r++) {
    const left = capacity[r - 2];
    const key = `${left},${prefix[r - 1] + left}`;
    waiting.set(key, (waiting.get(key) ?? 0) + 1);
    total += waiting.get(`${capacity[r]},${prefix[r]}`) ?? 0;
  }
  return total;
}

module.exports = { countStableSubarrays };
