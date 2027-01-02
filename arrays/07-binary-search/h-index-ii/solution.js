function hIndex(citations) {
  const n = citations.length;
  let low = 0;
  let high = n;
  while (low < high) {
    const mid = (low + high) >> 1;
    if (citations[mid] >= n - mid) high = mid;
    else low = mid + 1;
  }
  return n - low;
}

module.exports = { hIndex };
