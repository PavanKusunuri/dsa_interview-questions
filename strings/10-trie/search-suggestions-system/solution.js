function suggestedProducts(products, searchWord) {
  const sorted = [...products].sort();
  const result = [];
  let start = 0;
  for (let i = 1; i <= searchWord.length; i++) {
    const prefix = searchWord.slice(0, i);
    let high = sorted.length;
    while (start < high) {
      const mid = (start + high) >> 1;
      if (sorted[mid] < prefix) start = mid + 1;
      else high = mid;
    }
    result.push(sorted.slice(start, start + 3).filter((p) => p.startsWith(prefix)));
  }
  return result;
}

module.exports = { suggestedProducts };
