function areaOfMaxDiagonal(dimensions) {
  let diagonal = 0;
  let area = 0;
  for (const [l, w] of dimensions) {
    const d = l * l + w * w;
    if (d > diagonal || (d === diagonal && l * w > area)) [diagonal, area] = [d, l * w];
  }
  return area;
}

module.exports = { areaOfMaxDiagonal };
