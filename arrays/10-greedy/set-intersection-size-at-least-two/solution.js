function intersectionSizeTwo(intervals) {
  let count = 0;
  let a = -1;
  let b = -1;
  for (const [start, end] of [...intervals].sort((x, y) => x[1] - y[1] || y[0] - x[0])) {
    if (start > b) {
      count += 2;
      [a, b] = [end - 1, end];
    } else if (start > a) {
      count++;
      [a, b] = [b, end];
    }
  }
  return count;
}

module.exports = { intersectionSizeTwo };
