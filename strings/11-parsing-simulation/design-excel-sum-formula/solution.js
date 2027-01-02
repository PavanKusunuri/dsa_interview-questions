class Excel {
  constructor(height, width) {
    this.cells = new Map();
  }

  set(row, column, val) {
    this.cells.set(column + row, val);
  }

  get(row, column) {
    const memo = new Map();
    const value = (cell) => {
      if (!memo.has(cell)) {
        const content = this.cells.get(cell) ?? 0;
        let total = content;
        if (typeof content !== 'number') {
          total = 0;
          for (const [ref, times] of content) total += value(ref) * times;
        }
        memo.set(cell, total);
      }
      return memo.get(cell);
    };
    return value(column + row);
  }

  sum(row, column, numbers) {
    const refs = new Map();
    for (const item of numbers) {
      const [first, last = first] = item.split(':');
      for (let code = first.charCodeAt(0); code <= last.charCodeAt(0); code++) {
        for (let r = Number(first.slice(1)); r <= Number(last.slice(1)); r++) {
          const cell = String.fromCharCode(code) + r;
          refs.set(cell, (refs.get(cell) ?? 0) + 1);
        }
      }
    }
    this.cells.set(column + row, refs);
    return this.get(row, column);
  }
}

module.exports = { Excel };
