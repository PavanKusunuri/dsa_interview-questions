function minMirrorPairDistance(nums) {
  const waiting = new Map();
  let best = -1;
  nums.forEach((x, i) => {
    if (waiting.has(x) && (best < 0 || i - waiting.get(x) < best)) best = i - waiting.get(x);
    waiting.set(Number([...String(x)].reverse().join('')), i);
  });
  return best;
}

module.exports = { minMirrorPairDistance };
