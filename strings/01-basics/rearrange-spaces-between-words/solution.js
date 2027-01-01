function reorderSpaces(text) {
  const words = text.split(' ').filter(Boolean);
  const spaces = text.split(' ').length - 1;
  const gap = words.length > 1 ? Math.floor(spaces / (words.length - 1)) : 0;
  return words.join(' '.repeat(gap)).padEnd(text.length, ' ');
}

module.exports = { reorderSpaces };
