function findSubstring(s, words) {
  const size = words[0].length;
  const need = new Map();
  for (const w of words) need.set(w, (need.get(w) ?? 0) + 1);
  const result = [];
  for (let offset = 0; offset < size; offset++) {
    let seen = new Map();
    let left = offset;
    let used = 0;
    for (let right = offset; right + size <= s.length; right += size) {
      const word = s.slice(right, right + size);
      if (!need.has(word)) {
        seen = new Map();
        used = 0;
        left = right + size;
        continue;
      }
      seen.set(word, (seen.get(word) ?? 0) + 1);
      used++;
      while (seen.get(word) > need.get(word)) {
        const out = s.slice(left, left + size);
        seen.set(out, seen.get(out) - 1);
        used--;
        left += size;
      }
      if (used === words.length) result.push(left);
    }
  }
  return result;
}

module.exports = { findSubstring };
