function betterCompression(compressed) {
  const total = new Map();
  for (const [, letter, count] of compressed.matchAll(/([a-z])(\d+)/g)) {
    total.set(letter, (total.get(letter) ?? 0) + Number(count));
  }
  return [...total.keys()].sort().map((c) => c + total.get(c)).join('');
}

module.exports = { betterCompression };
