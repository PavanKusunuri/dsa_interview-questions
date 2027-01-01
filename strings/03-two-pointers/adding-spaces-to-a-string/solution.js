function addSpaces(s, spaces) {
  const parts = [];
  let previous = 0;
  for (const i of spaces) {
    parts.push(s.slice(previous, i));
    previous = i;
  }
  parts.push(s.slice(previous));
  return parts.join(' ');
}

module.exports = { addSpaces };
