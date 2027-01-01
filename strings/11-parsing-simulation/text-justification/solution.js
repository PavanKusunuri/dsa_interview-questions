function fullJustify(words, maxWidth) {
  const lines = [];
  let i = 0;
  while (i < words.length) {
    let j = i + 1;
    let length = words[i].length;
    while (j < words.length && length + 1 + words[j].length <= maxWidth) {
      length += 1 + words[j++].length;
    }
    const line = words.slice(i, j);
    const gaps = line.length - 1;
    if (j === words.length || gaps === 0) {
      lines.push(line.join(' ').padEnd(maxWidth));
    } else {
      const spaces = maxWidth - line.reduce((sum, w) => sum + w.length, 0);
      const base = Math.floor(spaces / gaps);
      const extra = spaces % gaps;
      let text = '';
      for (let k = 0; k < gaps; k++) text += line[k] + ' '.repeat(base + (k < extra ? 1 : 0));
      lines.push(text + line[gaps]);
    }
    i = j;
  }
  return lines;
}

module.exports = { fullJustify };
