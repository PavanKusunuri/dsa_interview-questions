function maxFont(text, w, h, fonts, widths, heights) {
  let low = 0;
  let high = fonts.length;
  while (low < high) {
    const mid = (low + high) >> 1;
    if (heights[mid] <= h && widths[mid] * text.length <= w) low = mid + 1;
    else high = mid;
  }
  return low ? fonts[low - 1] : -1;
}

module.exports = { maxFont };
