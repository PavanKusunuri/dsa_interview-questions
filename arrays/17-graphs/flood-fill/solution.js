function floodFill(image, sr, sc, color) {
  const old = image[sr][sc];
  const stack = old === color ? [] : [[sr, sc]];
  while (stack.length) {
    const [r, c] = stack.pop();
    if (image[r]?.[c] !== old) continue;
    image[r][c] = color;
    stack.push([r + 1, c], [r - 1, c], [r, c + 1], [r, c - 1]);
  }
  return image;
}

module.exports = { floodFill };
