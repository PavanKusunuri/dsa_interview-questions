function fixedPoint(arr) {
  let low = 0;
  let high = arr.length;
  while (low < high) {
    const mid = (low + high) >> 1;
    if (arr[mid] < mid) low = mid + 1;
    else high = mid;
  }
  return arr[low] === low ? low : -1;
}

module.exports = { fixedPoint };
