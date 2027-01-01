function countTime(time) {
  let total = 0;
  for (let h = 0; h < 24; h++) {
    for (let m = 0; m < 60; m++) {
      const text = `${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}`;
      if ([...time].every((p, i) => p === '?' || p === text[i])) total++;
    }
  }
  return total;
}

module.exports = { countTime };
