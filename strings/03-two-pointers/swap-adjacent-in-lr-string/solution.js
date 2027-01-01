function canTransform(start, result) {
  const pieces = (s) => [...s].map((c, i) => [c, i]).filter(([c]) => c !== 'X');
  const a = pieces(start);
  const b = pieces(result);
  return (
    a.length === b.length &&
    a.every(([c, i], k) => c === b[k][0] && (c === 'L' ? i >= b[k][1] : i <= b[k][1]))
  );
}

module.exports = { canTransform };
