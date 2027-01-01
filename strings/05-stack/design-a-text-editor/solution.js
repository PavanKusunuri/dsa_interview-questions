class TextEditor {
  constructor() {
    this.left = [];
    this.right = [];
  }

  addText(text) {
    for (const c of text) this.left.push(c);
  }

  deleteText(k) {
    const count = Math.min(k, this.left.length);
    this.left.length -= count;
    return count;
  }

  cursorLeft(k) {
    for (let i = Math.min(k, this.left.length); i > 0; i--) this.right.push(this.left.pop());
    return this.left.slice(-10).join('');
  }

  cursorRight(k) {
    for (let i = Math.min(k, this.right.length); i > 0; i--) this.left.push(this.right.pop());
    return this.left.slice(-10).join('');
  }
}

module.exports = { TextEditor };
