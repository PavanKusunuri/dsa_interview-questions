function rearrangeBarcodes(barcodes) {
  const count = new Map();
  for (const x of barcodes) count.set(x, (count.get(x) ?? 0) + 1);
  const ordered = [...barcodes].sort((a, b) => count.get(b) - count.get(a) || a - b);
  const result = new Array(barcodes.length);
  let at = 0;
  for (const x of ordered) {
    result[at] = x;
    at += 2;
    if (at >= barcodes.length) at = 1;
  }
  return result;
}

module.exports = { rearrangeBarcodes };
