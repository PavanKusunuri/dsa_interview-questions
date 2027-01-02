function minimumIndex(capacity, itemSize) {
  let best = -1;
  capacity.forEach((c, i) => {
    if (c >= itemSize && (best < 0 || c < capacity[best])) best = i;
  });
  return best;
}

module.exports = { minimumIndex };
