function decodeCiphertext(encodedText, rows) {
  const cols = encodedText.length / rows;
  let result = '';
  for (let start = 0; start < cols; start++) {
    for (let r = 0; r < Math.min(rows, cols - start); r++) result += encodedText[r * cols + start + r];
  }
  return result.trimEnd();
}

module.exports = { decodeCiphertext };
