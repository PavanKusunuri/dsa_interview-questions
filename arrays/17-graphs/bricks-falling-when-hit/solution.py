class DSU:
    def __init__(self, n: int):
        self.parent = list(range(n))
        self.size = [1] * n
        self.count = n

    def find(self, x: int) -> int:
        while self.parent[x] != x:
            self.parent[x] = self.parent[self.parent[x]]
            x = self.parent[x]
        return x

    def union(self, a: int, b: int) -> bool:
        a, b = self.find(a), self.find(b)
        if a == b:
            return False
        if self.size[a] < self.size[b]:
            a, b = b, a
        self.parent[b] = a
        self.size[a] += self.size[b]
        self.count -= 1
        return True

def hit_bricks(grid: list[list[int]], hits: list[list[int]]) -> list[int]:
    rows, cols = len(grid), len(grid[0])
    board = [row[:] for row in grid]
    for r, c in hits:
        board[r][c] = 0
    roof = rows * cols
    dsu = DSU(roof + 1)
    size = [1] * (roof + 1)
    size[roof] = 0

    def join(a, b):
        x, y = dsu.find(a), dsu.find(b)
        if x != y:
            total = size[x] + size[y]
            dsu.union(x, y)
            size[dsu.find(x)] = total

    def attach(r, c):
        if r == 0:
            join(c, roof)
        for i, j in ((r + 1, c), (r - 1, c), (r, c + 1), (r, c - 1)):
            if 0 <= i < rows and 0 <= j < cols and board[i][j]:
                join(r * cols + c, i * cols + j)

    for r in range(rows):
        for c in range(cols):
            if board[r][c]:
                attach(r, c)
    result = []
    for r, c in reversed(hits):
        if not grid[r][c]:
            result.append(0)
            continue
        before = size[dsu.find(roof)]
        board[r][c] = 1
        attach(r, c)
        result.append(max(0, size[dsu.find(roof)] - before - 1))
    return result[::-1]
