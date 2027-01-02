function maximumBags(capacity, rocks, additionalRocks) {
  let full = 0;
  for (const need of capacity.map((c, i) => c - rocks[i]).sort((a, b) => a - b)) {
    if (need > additionalRocks) break;
    additionalRocks -= need;
    full++;
  }
  return full;
}

module.exports = { maximumBags };
