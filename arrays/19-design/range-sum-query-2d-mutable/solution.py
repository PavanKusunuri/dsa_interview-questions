class NumMatrix:
    def __init__(self, matrix):
        self.values = [[0] * len(matrix[0]) for _ in matrix]
        self.tree = [[0] * (len(matrix[0]) + 1) for _ in range(len(matrix) + 1)]
        for r, row in enumerate(matrix):
            for c, v in enumerate(row):
                self.update(r, c, v)

    def update(self, row: int, col: int, val: int) -> None:
        delta = val - self.values[row][col]
        self.values[row][col] = val
        r = row + 1
        while r < len(self.tree):
            c = col + 1
            while c < len(self.tree[0]):
                self.tree[r][c] += delta
                c += c & -c
            r += r & -r

    def _prefix(self, rows, cols):
        total = 0
        while rows:
            c = cols
            while c:
                total += self.tree[rows][c]
                c &= c - 1
            rows &= rows - 1
        return total

    def sum_region(self, row1: int, col1: int, row2: int, col2: int) -> int:
        return (self._prefix(row2 + 1, col2 + 1) - self._prefix(row1, col2 + 1)
                - self._prefix(row2 + 1, col1) + self._prefix(row1, col1))
