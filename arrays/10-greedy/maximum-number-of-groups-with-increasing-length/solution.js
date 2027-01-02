function maxIncreasingGroups(usageLimits) {
  let total = 0;
  let groups = 0;
  for (const x of [...usageLimits].sort((a, b) => a - b)) {
    total += x;
    if (total >= ((groups + 1) * (groups + 2)) / 2) groups++;
  }
  return groups;
}

module.exports = { maxIncreasingGroups };
