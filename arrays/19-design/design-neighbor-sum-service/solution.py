class NeighborSum:
    def __init__(self, grid):
        self.cells = {(r, c): v for r, row in enumerate(grid) for c, v in enumerate(row)}
        self.where = {v: cell for cell, v in self.cells.items()}

    def _sum(self, value, offsets):
        r, c = self.where[value]
        return sum(self.cells.get((r + dr, c + dc), 0) for dr, dc in offsets)

    def adjacent_sum(self, value):
        return self._sum(value, ((1, 0), (-1, 0), (0, 1), (0, -1)))

    def diagonal_sum(self, value):
        return self._sum(value, ((1, 1), (1, -1), (-1, 1), (-1, -1)))
