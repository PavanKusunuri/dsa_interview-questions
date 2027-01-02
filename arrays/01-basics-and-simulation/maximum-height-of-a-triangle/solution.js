function maxHeightOfTriangle(red, blue) {
  const height = (first, second) => {
    const left = [first, second];
    let row = 0;
    while (left[row % 2] >= row + 1) {
      left[row % 2] -= row + 1;
      row++;
    }
    return row;
  };
  return Math.max(height(red, blue), height(blue, red));
}

module.exports = { maxHeightOfTriangle };
