function maxLength(arr) {
  const masks = [0];
  for (const word of arr) {
    if (new Set(word).size < word.length) continue;
    let bits = 0;
    for (const c of word) bits |= 1 << (c.charCodeAt(0) - 97);
    for (const m of [...masks]) {
      if (!(m & bits)) masks.push(m | bits);
    }
  }
  return Math.max(...masks.map((m) => m.toString(2).split('1').length - 1));
}

module.exports = { maxLength };
