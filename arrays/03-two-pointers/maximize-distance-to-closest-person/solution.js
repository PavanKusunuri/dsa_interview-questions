function maxDistToClosest(seats) {
  let previous = -1;
  let best = 0;
  seats.forEach((s, i) => {
    if (!s) return;
    best = Math.max(best, previous < 0 ? i : Math.floor((i - previous) / 2));
    previous = i;
  });
  return Math.max(best, seats.length - 1 - previous);
}

module.exports = { maxDistToClosest };
