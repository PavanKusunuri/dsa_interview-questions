function maxTotalReward(rewardValues) {
  let reachable = 1n;
  for (const v of [...new Set(rewardValues)].sort((a, b) => a - b)) {
    reachable |= (reachable & ((1n << BigInt(v)) - 1n)) << BigInt(v);
  }
  return reachable.toString(2).length - 1;
}

module.exports = { maxTotalReward };
