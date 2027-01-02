function mergeCloseCharactersLarge(s, k) {
  const result = [];
  const last = new Map();
  for (const c of s) {
    if (last.has(c) && result.length - last.get(c) <= k) continue;
    last.set(c, result.length);
    result.push(c);
  }
  return result.join('');
}

module.exports = { mergeCloseCharactersLarge };
