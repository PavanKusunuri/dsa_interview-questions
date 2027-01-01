function customersTurnedAway(n, seq) {
  const seated = new Set();
  const waiting = new Set();
  let turned = 0;
  for (const c of seq) {
    if (seated.delete(c) || waiting.delete(c)) continue;
    if (seated.size < n) seated.add(c);
    else {
      waiting.add(c);
      turned++;
    }
  }
  return turned;
}

module.exports = { customersTurnedAway };
