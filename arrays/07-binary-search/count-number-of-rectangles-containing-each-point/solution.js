// first index whose value is >= x
const lowerBound = (a, x) => {
  let low = 0;
  let high = a.length;
  while (low < high) {
    const mid = (low + high) >> 1;
    if (a[mid] < x) low = mid + 1;
    else high = mid;
  }
  return low;
};
function countRectangles(rectangles, points) {
  const lengths = Array.from({ length: 101 }, () => []);
  for (const [length, height] of rectangles) lengths[height].push(length);
  for (const row of lengths) row.sort((a, b) => a - b);
  return points.map(([x, y]) => {
    let total = 0;
    for (let h = y; h <= 100; h++) total += lengths[h].length - lowerBound(lengths[h], x);
    return total;
  });
}

module.exports = { countRectangles };
