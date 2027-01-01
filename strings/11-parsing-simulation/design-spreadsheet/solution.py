class Spreadsheet:
    def __init__(self, rows: int):
        self.cells: dict[str, int] = {}

    def set_cell(self, cell: str, value: int) -> None:
        self.cells[cell] = value

    def reset_cell(self, cell: str) -> None:
        self.cells.pop(cell, None)

    def get_value(self, formula: str) -> int:
        return sum(int(x) if x.isdigit() else self.cells.get(x, 0) for x in formula[1:].split("+"))
