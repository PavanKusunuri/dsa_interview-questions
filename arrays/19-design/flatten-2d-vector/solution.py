class Vector2D:
    def __init__(self, vec):
        self.vec = vec
        self.row = self.col = 0

    def _settle(self):
        while self.row < len(self.vec) and self.col == len(self.vec[self.row]):
            self.row += 1
            self.col = 0

    def next(self) -> int:
        self._settle()
        value = self.vec[self.row][self.col]
        self.col += 1
        return value

    def has_next(self) -> bool:
        self._settle()
        return self.row < len(self.vec)
