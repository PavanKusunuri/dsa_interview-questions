function reconstructMatrix(upper, lower, colsum) {
  const twos = colsum.filter((s) => s === 2).length;
  upper -= twos;
  lower -= twos;
  if (upper < 0 || lower < 0 || upper + lower !== colsum.filter((s) => s === 1).length) return [];
  const top = [];
  const bottom = [];
  for (const s of colsum) {
    const first = s === 2 || (s === 1 && upper > 0) ? 1 : 0;
    if (s === 1 && first) upper--;
    top.push(first);
    bottom.push(s - first);
  }
  return [top, bottom];
}

module.exports = { reconstructMatrix };
