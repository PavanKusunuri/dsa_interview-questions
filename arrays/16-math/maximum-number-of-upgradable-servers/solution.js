function maxUpgrades(count, upgrade, sell, money) {
  return count.map((c, i) => Math.min(c, Math.floor((c * sell[i] + money[i]) / (upgrade[i] + sell[i]))));
}

module.exports = { maxUpgrades };
