function numOfUnplacedFruits(fruits, baskets) {
  const free = [...baskets];
  let unplaced = 0;
  for (const fruit of fruits) {
    const i = free.findIndex((size) => size >= fruit);
    if (i < 0) unplaced++;
    else free[i] = 0;
  }
  return unplaced;
}

module.exports = { numOfUnplacedFruits };
