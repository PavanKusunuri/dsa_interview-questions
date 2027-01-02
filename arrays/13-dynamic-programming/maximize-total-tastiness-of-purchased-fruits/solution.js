function maxTastiness(price, tastiness, maxAmount, maxCoupons) {
  const best = Array.from({ length: maxAmount + 1 }, () => new Array(maxCoupons + 1).fill(0));
  price.forEach((cost, i) => {
    const taste = tastiness[i];
    const half = Math.floor(cost / 2);
    for (let money = maxAmount; money >= half; money--) {
      for (let c = maxCoupons; c >= 0; c--) {
        if (money >= cost) best[money][c] = Math.max(best[money][c], best[money - cost][c] + taste);
        if (c) best[money][c] = Math.max(best[money][c], best[money - half][c - 1] + taste);
      }
    }
  });
  return best[maxAmount][maxCoupons];
}

module.exports = { maxTastiness };
