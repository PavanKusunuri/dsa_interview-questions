function countGroups(position, speed, distance) {
  let groups = 0;
  let ahead = Infinity;
  for (let i = position.length - 1; i >= 0; i--) {
    if (i + 1 < position.length && position[i + 1] - position[i] <= distance) continue;
    if (speed[i] <= ahead) {
      groups++;
      ahead = speed[i];
    }
  }
  return groups;
}

module.exports = { countGroups };
