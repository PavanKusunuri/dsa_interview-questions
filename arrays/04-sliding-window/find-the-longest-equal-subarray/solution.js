function longestEqualSubarray(nums, k) {
  const spots = new Map();
  nums.forEach((x, i) => {
    if (!spots.has(x)) spots.set(x, []);
    spots.get(x).push(i);
  });
  let best = 0;
  for (const p of spots.values()) {
    let left = 0;
    for (let right = 0; right < p.length; right++) {
      while (p[right] - p[left] - (right - left) > k) left++;
      best = Math.max(best, right - left + 1);
    }
  }
  return best;
}

module.exports = { longestEqualSubarray };
