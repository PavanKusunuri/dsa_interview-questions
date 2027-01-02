// LeetCode's shape: it passes read4 and expects read(buf, n) back
function solution(read4) {
  return (buf, n) => {
    const buf4 = new Array(4);
    let total = 0;
    while (total < n) {
      const got = read4(buf4);
      const take = Math.min(got, n - total);
      for (let i = 0; i < take; i++) buf[total++] = buf4[i];
      if (got < 4) break;
    }
    return total;
  };
}

// Used by the tests: build read4 over the file contents and return the text read
function readNCharacters(content, n) {
  let position = 0;
  const read4 = (buf4) => {
    const chunk = content.slice(position, position + 4);
    for (let i = 0; i < chunk.length; i++) buf4[i] = chunk[i];
    position += chunk.length;
    return chunk.length;
  };
  const buf = [];
  const total = solution(read4)(buf, n);
  return buf.slice(0, total).join('');
}

module.exports = { readNCharacters, solution };
