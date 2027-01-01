function numberOfLines(widths, s) {
  let lines = 1;
  let used = 0;
  for (const c of s) {
    const width = widths[c.charCodeAt(0) - 97];
    if (used + width > 100) {
      lines++;
      used = 0;
    }
    used += width;
  }
  return [lines, used];
}

module.exports = { numberOfLines };
