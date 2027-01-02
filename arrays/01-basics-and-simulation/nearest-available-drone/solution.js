function nearestDrone(drones, target) {
  const [tx, ty] = target;
  let best = -1;
  let closest = Infinity;
  drones.forEach(([x, y, reach], i) => {
    const distance = Math.abs(x - tx) + Math.abs(y - ty);
    if (distance <= reach && distance < closest) {
      closest = distance;
      best = i;
    }
  });
  return best;
}

module.exports = { nearestDrone };
