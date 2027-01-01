class Spreadsheet {
  constructor(rows) {
    this.cells = new Map();
  }

  setCell(cell, value) {
    this.cells.set(cell, value);
  }

  resetCell(cell) {
    this.cells.delete(cell);
  }

  getValue(formula) {
    return formula
      .slice(1)
      .split('+')
      .reduce((total, x) => total + (/^\d+$/.test(x) ? Number(x) : this.cells.get(x) ?? 0), 0);
  }
}

module.exports = { Spreadsheet };
