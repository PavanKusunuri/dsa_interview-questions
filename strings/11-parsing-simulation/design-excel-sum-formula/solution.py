from collections import Counter

class Excel:
    def __init__(self, height: int, width: str):
        self.cells: dict[str, object] = {}

    def set(self, row: int, column: str, val: int) -> None:
        self.cells[f"{column}{row}"] = val

    def get(self, row: int, column: str) -> int:
        memo: dict[str, int] = {}

        def value(cell: str) -> int:
            if cell not in memo:
                content = self.cells.get(cell, 0)
                memo[cell] = (content if isinstance(content, int)
                              else sum(value(ref) * times for ref, times in content.items()))
            return memo[cell]

        return value(f"{column}{row}")

    def sum(self, row: int, column: str, numbers: list[str]) -> int:
        refs: Counter = Counter()
        for item in numbers:
            first, _, last = item.partition(":")
            last = last or first
            for code in range(ord(first[0]), ord(last[0]) + 1):
                for r in range(int(first[1:]), int(last[1:]) + 1):
                    refs[f"{chr(code)}{r}"] += 1
        self.cells[f"{column}{row}"] = refs
        return self.get(row, column)
