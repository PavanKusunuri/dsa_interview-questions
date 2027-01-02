function nonSpecialCount(l, r) {
  const limit = Math.floor(Math.sqrt(r));
  const composite = new Array(limit + 1).fill(false);
  let special = 0;
  for (let p = 2; p <= limit; p++) {
    if (composite[p]) continue;
    for (let m = p * p; m <= limit; m += p) composite[m] = true;
    if (p * p >= l) special++;
  }
  return r - l + 1 - special;
}

module.exports = { nonSpecialCount };
