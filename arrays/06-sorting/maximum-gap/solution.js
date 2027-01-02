function maximumGap(nums) {
  const low = nums.reduce((a, b) => Math.min(a, b));
  const high = nums.reduce((a, b) => Math.max(a, b));
  if (low === high) return 0;
  const width = Math.max(1, Math.floor((high - low) / (nums.length - 1)));
  const count = Math.floor((high - low) / width) + 1;
  const mins = new Array(count).fill(Infinity);
  const maxs = new Array(count).fill(-Infinity);
  for (const x of nums) {
    const k = Math.floor((x - low) / width);
    mins[k] = Math.min(mins[k], x);
    maxs[k] = Math.max(maxs[k], x);
  }
  let best = 0;
  let previous = low;
  for (let k = 0; k < count; k++) {
    if (mins[k] === Infinity) continue;
    best = Math.max(best, mins[k] - previous);
    previous = maxs[k];
  }
  return best;
}

module.exports = { maximumGap };
