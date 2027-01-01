function minDeletionSizeIii(strs) {
  const width = strs[0].length;
  const longest = new Array(width).fill(1);
  for (let j = 0; j < width; j++) {
    for (let i = 0; i < j; i++) {
      if (strs.every((row) => row[i] <= row[j])) longest[j] = Math.max(longest[j], longest[i] + 1);
    }
  }
  return width - Math.max(...longest);
}

module.exports = { minDeletionSizeIii };
