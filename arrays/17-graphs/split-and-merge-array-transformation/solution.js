function minSplitMerge(nums1, nums2) {
  const goal = String(nums2);
  const seen = new Set([String(nums1)]);
  let level = [nums1];
  let moves = 0;
  while (!seen.has(goal)) {
    moves++;
    const following = [];
    for (const a of level) {
      for (let i = 0; i < a.length; i++) {
        for (let j = i + 1; j <= a.length; j++) {
          const rest = [...a.slice(0, i), ...a.slice(j)];
          const block = a.slice(i, j);
          for (let at = 0; at <= rest.length; at++) {
            const b = [...rest.slice(0, at), ...block, ...rest.slice(at)];
            const key = String(b);
            if (seen.has(key)) continue;
            seen.add(key);
            following.push(b);
          }
        }
      }
    }
    level = following;
  }
  return moves;
}

module.exports = { minSplitMerge };
