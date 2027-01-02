function maxTotalReward(rewardValues) {
  let reachable = 1n;
  for (const v of [...new Set(rewardValues)].sort((a, b) => a - b)) {
    const shift = BigInt(v);
    reachable |= BigInt.asUintN(v, reachable) << shift;
  }
  return reachable.toString(2).length - 1;
}

module.exports = { maxTotalReward };
