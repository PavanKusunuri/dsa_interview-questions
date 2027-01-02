function readNCharacters(file, n) {
  // LeetCode supplies read4(buf4); the tests pass the file contents, so build read4 from them
  let position = 0;
  const read4 =
    typeof file === 'function'
      ? file
      : (buf4) => {
          const chunk = file.slice(position, position + 4);
          [...chunk].forEach((ch, i) => (buf4[i] = ch));
          position += chunk.length;
          return chunk.length;
        };
  const result = [];
  const buf4 = new Array(4);
  while (result.length < n) {
    const got = read4(buf4);
    result.push(...buf4.slice(0, got));
    if (got < 4) break;
  }
  return result.slice(0, n).join('');
}

module.exports = { readNCharacters };
