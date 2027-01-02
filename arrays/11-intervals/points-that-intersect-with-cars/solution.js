function numberOfPoints(nums) {
  const points = new Set();
  for (const [start, end] of nums) for (let x = start; x <= end; x++) points.add(x);
  return points.size;
}

module.exports = { numberOfPoints };
