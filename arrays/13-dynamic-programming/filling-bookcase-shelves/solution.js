function minHeightShelves(books, shelfWidth) {
  const best = new Array(books.length + 1).fill(Infinity);
  best[0] = 0;
  for (let i = 1; i <= books.length; i++) {
    let width = 0;
    let height = 0;
    for (let j = i - 1; j >= 0; j--) {
      width += books[j][0];
      if (width > shelfWidth) break;
      height = Math.max(height, books[j][1]);
      best[i] = Math.min(best[i], best[j] + height);
    }
  }
  return best[books.length];
}

module.exports = { minHeightShelves };
