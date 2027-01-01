class FileReader {
  constructor(content) {
    this.content = content;
    this.offset = 0;
    this.buffer = '';
    this.position = 0;
  }

  read4() {
    const chunk = this.content.slice(this.offset, this.offset + 4);
    this.offset += chunk.length;
    return chunk;
  }

  read(n) {
    let result = '';
    while (result.length < n) {
      if (this.position === this.buffer.length) {
        this.buffer = this.read4();
        this.position = 0;
        if (!this.buffer) break;
      }
      result += this.buffer[this.position++];
    }
    return result;
  }
}

module.exports = { FileReader };
