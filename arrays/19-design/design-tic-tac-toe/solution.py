from collections import Counter

class TicTacToe:
    def __init__(self, n):
        self.n = n
        self.lines = Counter()

    def move(self, row: int, col: int, player: int) -> int:
        sign = 1 if player == 1 else -1
        keys = [("row", row), ("col", col)]
        if row == col:
            keys.append(("diagonal", 0))
        if row + col == self.n - 1:
            keys.append(("anti", 0))
        for key in keys:
            self.lines[key] += sign
        return player if any(abs(self.lines[key]) == self.n for key in keys) else 0
