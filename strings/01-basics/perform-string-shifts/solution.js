function stringShift(s, shift) {
  const total = shift.reduce((t, [direction, amount]) => t + (direction ? amount : -amount), 0);
  const net = ((total % s.length) + s.length) % s.length;
  return s.slice(s.length - net) + s.slice(0, s.length - net);
}

module.exports = { stringShift };
