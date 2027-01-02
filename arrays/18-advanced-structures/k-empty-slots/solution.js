function kEmptySlots(bulbs, k) {
  const day = new Array(bulbs.length);
  bulbs.forEach((position, i) => (day[position - 1] = i + 1));
  let best = Infinity;
  let left = 0;
  let right = k + 1;
  for (let i = 1; right < day.length; i++) {
    const later = Math.max(day[left], day[right]);
    if (i === right) best = Math.min(best, later);
    if (i === right || day[i] < later) {
      left = i;
      right = i + k + 1;
    }
  }
  return best < Infinity ? best : -1;
}

module.exports = { kEmptySlots };
