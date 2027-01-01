function countEqual012(s) {
  const count = [0, 0, 0];
  const seen = new Map([['0,0', 1]]);
  let total = 0;
  for (const c of s) {
    count[Number(c)]++;
    const key = `${count[0] - count[1]},${count[1] - count[2]}`;
    total += seen.get(key) ?? 0;
    seen.set(key, (seen.get(key) ?? 0) + 1);
  }
  return total;
}

module.exports = { countEqual012 };
