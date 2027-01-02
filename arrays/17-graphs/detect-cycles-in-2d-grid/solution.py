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

def contains_cycle(grid: list[list[str]]) -> bool:
    rows, cols = len(grid), len(grid[0])
    dsu = DSU(rows * cols)
    for r in range(rows):
        for c in range(cols):
            if r and grid[r - 1][c] == grid[r][c] and not dsu.union(r * cols + c, (r - 1) * cols + c):
                return True
            if c and grid[r][c - 1] == grid[r][c] and not dsu.union(r * cols + c, r * cols + c - 1):
                return True
    return False
