// LeetCode's shape: it passes read4 and expects read(buf, n) back, called repeatedly
function solution(read4) {
  const buffer = new Array(4);
  let position = 0;
  let size = 0;
  return (buf, n) => {
    let total = 0;
    while (total < n) {
      if (position === size) {
        size = read4(buffer);
        position = 0;
        if (!size) break;
      }
      buf[total++] = buffer[position++];
    }
    return total;
  };
}

// Used by the tests: build read4 over a string and return the text read
class FileReader {
  constructor(content) {
    let offset = 0;
    this.reader = solution((buf4) => {
      const chunk = content.slice(offset, offset + 4);
      for (let i = 0; i < chunk.length; i++) buf4[i] = chunk[i];
      offset += chunk.length;
      return chunk.length;
    });
  }

  read(n) {
    const buf = [];
    const total = this.reader(buf, n);
    return buf.slice(0, total).join('');
  }
}

module.exports = { FileReader, solution };
