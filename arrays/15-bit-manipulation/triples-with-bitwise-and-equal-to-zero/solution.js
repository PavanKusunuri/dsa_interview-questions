function countTriplets(nums) {
  const pairs = new Array(1 << 16).fill(0);
  for (const a of nums) for (const b of nums) pairs[a & b]++;
  let total = 0;
  for (const x of nums) {
    // every mask that shares no bit with x
    const free = 0xffff & ~x;
    for (let mask = free; ; mask = (mask - 1) & free) {
      total += pairs[mask];
      if (!mask) break;
    }
  }
  return total;
}

module.exports = { countTriplets };
