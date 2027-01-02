function fallingSquares(positions) {
  const landed = [];
  let best = 0;
  return positions.map(([left, side]) => {
    const right = left + side;
    let base = 0;
    for (const [a, b, h] of landed) if (a < right && left < b) base = Math.max(base, h);
    landed.push([left, right, base + side]);
    return (best = Math.max(best, base + side));
  });
}

module.exports = { fallingSquares };
