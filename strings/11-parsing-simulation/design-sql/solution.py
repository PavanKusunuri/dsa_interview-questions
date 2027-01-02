class SQL:
    def __init__(self, names: list[str], columns: list[int]):
        self.width = dict(zip(names, columns))
        self.rows: dict[str, dict[int, list[str]]] = {name: {} for name in names}
        self.next_id = {name: 1 for name in names}

    def ins(self, name: str, row: list[str]) -> bool:
        if self.width.get(name) != len(row):
            return False
        self.rows[name][self.next_id[name]] = row
        self.next_id[name] += 1
        return True

    def rmv(self, name: str, row_id: int) -> None:
        self.rows.get(name, {}).pop(row_id, None)

    def sel(self, name: str, row_id: int, column_id: int) -> str:
        row = self.rows.get(name, {}).get(row_id)
        if row is None or not 1 <= column_id <= len(row):
            return "<null>"
        return row[column_id - 1]

    def exp(self, name: str) -> list[str]:
        return [",".join([str(i), *row]) for i, row in self.rows.get(name, {}).items()]
