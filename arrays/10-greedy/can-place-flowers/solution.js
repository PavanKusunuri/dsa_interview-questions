function canPlaceFlowers(flowerbed, n) {
  const bed = [0, ...flowerbed, 0];
  for (let i = 1; i < bed.length - 1; i++) {
    if (!(bed[i - 1] || bed[i] || bed[i + 1])) {
      bed[i] = 1;
      n--;
    }
  }
  return n <= 0;
}

module.exports = { canPlaceFlowers };
