function wateringPlants(plants, capacity) {
  let water = capacity;
  let steps = 0;
  plants.forEach((need, i) => {
    if (water < need) {
      steps += 2 * i;
      water = capacity;
    }
    water -= need;
    steps++;
  });
  return steps;
}

module.exports = { wateringPlants };
