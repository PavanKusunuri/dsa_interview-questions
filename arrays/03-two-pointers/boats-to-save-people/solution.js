function numRescueBoats(people, limit) {
  const sorted = [...people].sort((a, b) => a - b);
  let light = 0;
  let heavy = sorted.length - 1;
  let boats = 0;
  while (light <= heavy) {
    if (sorted[light] + sorted[heavy] <= limit) light++;
    heavy--;
    boats++;
  }
  return boats;
}

module.exports = { numRescueBoats };
