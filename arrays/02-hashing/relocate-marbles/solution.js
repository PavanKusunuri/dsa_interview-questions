function relocateMarbles(nums, moveFrom, moveTo) {
  const spots = new Set(nums);
  moveFrom.forEach((a, i) => {
    spots.delete(a);
    spots.add(moveTo[i]);
  });
  return [...spots].sort((a, b) => a - b);
}

module.exports = { relocateMarbles };
