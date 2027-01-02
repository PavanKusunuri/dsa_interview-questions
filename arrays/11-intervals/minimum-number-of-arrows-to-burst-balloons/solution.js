function findMinArrowShots(points) {
  let arrows = 0;
  let last = -Infinity;
  for (const [start, end] of [...points].sort((a, b) => a[1] - b[1])) {
    if (start > last) {
      arrows++;
      last = end;
    }
  }
  return arrows;
}

module.exports = { findMinArrowShots };
