function totalDistance(s) {
  const place = {};
  ['qwertyuiop', 'asdfghjkl', 'zxcvbnm'].forEach((row, r) => {
    [...row].forEach((c, i) => (place[c] = [r, i]));
  });
  let total = 0;
  let at = place.a;
  for (const c of s) {
    total += Math.abs(place[c][0] - at[0]) + Math.abs(place[c][1] - at[1]);
    at = place[c];
  }
  return total;
}

module.exports = { totalDistance };
