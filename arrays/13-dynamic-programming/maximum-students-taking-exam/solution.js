function maxStudents(seats) {
  const n = seats[0].length;
  let best = new Map([[0, 0]]);
  for (const row of seats) {
    const good = row.reduce((mask, seat, i) => (seat === '.' ? mask | (1 << i) : mask), 0);
    const following = new Map();
    for (let mask = 0; mask < 1 << n; mask++) {
      if (mask & ~good || mask & (mask << 1)) continue;
      const size = mask.toString(2).split('1').length - 1;
      let top = 0;
      for (const [above, total] of best) {
        if (!(mask & (above << 1)) && !(mask & (above >> 1))) top = Math.max(top, total);
      }
      following.set(mask, size + top);
    }
    best = following;
  }
  return Math.max(...best.values());
}

module.exports = { maxStudents };
