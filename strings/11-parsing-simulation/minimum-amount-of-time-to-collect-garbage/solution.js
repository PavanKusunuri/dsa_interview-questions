function garbageCollection(garbage, travel) {
  const distance = [0];
  for (const t of travel) distance.push(distance[distance.length - 1] + t);
  let total = garbage.reduce((a, house) => a + house.length, 0);
  for (const kind of 'MPG') {
    for (let i = garbage.length - 1; i >= 0; i--) {
      if (garbage[i].includes(kind)) {
        total += distance[i];
        break;
      }
    }
  }
  return total;
}

module.exports = { garbageCollection };
