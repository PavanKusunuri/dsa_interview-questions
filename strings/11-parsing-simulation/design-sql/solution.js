class SQL {
  constructor(names, columns) {
    this.tables = new Map(names.map((name, i) => [name, { width: columns[i], nextId: 1, rows: new Map() }]));
  }

  ins(name, row) {
    const table = this.tables.get(name);
    if (!table || table.width !== row.length) return false;
    table.rows.set(table.nextId++, row);
    return true;
  }

  rmv(name, rowId) {
    this.tables.get(name)?.rows.delete(rowId);
  }

  sel(name, rowId, columnId) {
    const row = this.tables.get(name)?.rows.get(rowId);
    return row && columnId >= 1 && columnId <= row.length ? row[columnId - 1] : '<null>';
  }

  exp(name) {
    const rows = this.tables.get(name)?.rows ?? new Map();
    return [...rows].map(([id, row]) => [id, ...row].join(','));
  }
}

module.exports = { SQL };
