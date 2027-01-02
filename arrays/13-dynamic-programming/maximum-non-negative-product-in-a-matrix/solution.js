function maxProductPath(grid) {
  let row = [];
  grid.forEach((line, r) => {
    const current = [];
    line.forEach((v, c) => {
      const options = [...(r ? row[c] : []), ...(c ? current[c - 1] : [])];
      const products = options.length ? options.map((x) => BigInt(v) * x) : [BigInt(v)];
      let high = products[0];
      let low = products[0];
      for (const p of products) {
        if (p > high) high = p;
        if (p < low) low = p;
      }
      current.push([high, low]);
    });
    row = current;
  });
  const best = row[row.length - 1][0];
  return best >= 0n ? Number(best % 1000000007n) : -1;
}

module.exports = { maxProductPath };
