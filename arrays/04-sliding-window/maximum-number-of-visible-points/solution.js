function visiblePoints(points, angle, location) {
  const [x0, y0] = location;
  const angles = [];
  let here = 0;
  for (const [x, y] of points) {
    if (x === x0 && y === y0) here++;
    else angles.push((Math.atan2(y - y0, x - x0) * 180) / Math.PI);
  }
  angles.sort((a, b) => a - b);
  const count = angles.length;
  for (let i = 0; i < count; i++) angles.push(angles[i] + 360);
  let best = 0;
  for (let right = 0, left = 0; right < angles.length; right++) {
    while (angles[right] - angles[left] > angle + 1e-9) left++;
    best = Math.max(best, right - left + 1);
  }
  return best + here;
}

module.exports = { visiblePoints };
