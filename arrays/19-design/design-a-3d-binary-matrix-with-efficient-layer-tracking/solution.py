from heapq import heappush, heappop

class Matrix3D:
    def __init__(self, n):
        self.n = n
        self.cells = set()
        self.count = [0] * n
        self.heap = [(0, -(n - 1))]

    def _change(self, x, step):
        self.count[x] += step
        heappush(self.heap, (-self.count[x], -x))

    def set_cell(self, x: int, y: int, z: int) -> None:
        if (x, y, z) not in self.cells:
            self.cells.add((x, y, z))
            self._change(x, 1)

    def unset_cell(self, x: int, y: int, z: int) -> None:
        if (x, y, z) in self.cells:
            self.cells.remove((x, y, z))
            self._change(x, -1)

    def largest_matrix(self) -> int:
        while -self.heap[0][0] != self.count[-self.heap[0][1]]:
            heappop(self.heap)
        return -self.heap[0][1]
