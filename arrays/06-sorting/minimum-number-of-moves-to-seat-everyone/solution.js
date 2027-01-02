function minMovesToSeat(seats, students) {
  const a = [...seats].sort((x, y) => x - y);
  const b = [...students].sort((x, y) => x - y);
  return a.reduce((total, x, i) => total + Math.abs(x - b[i]), 0);
}

module.exports = { minMovesToSeat };
