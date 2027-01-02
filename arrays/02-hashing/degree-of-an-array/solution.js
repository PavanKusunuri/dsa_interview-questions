function findShortestSubArray(nums) {
  const seen = new Map();
  nums.forEach((x, i) => {
    const entry = seen.get(x) ?? { first: i, last: i, count: 0 };
    entry.last = i;
    entry.count++;
    seen.set(x, entry);
  });
  let degree = 0;
  let best = 0;
  for (const { first, last, count } of seen.values()) {
    const length = last - first + 1;
    if (count > degree || (count === degree && length < best)) {
      degree = count;
      best = length;
    }
  }
  return best;
}

module.exports = { findShortestSubArray };
