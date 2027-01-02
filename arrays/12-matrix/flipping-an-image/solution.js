function flipAndInvertImage(image) {
  return image.map((row) => [...row].reverse().map((bit) => bit ^ 1));
}

module.exports = { flipAndInvertImage };
