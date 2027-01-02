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

def regions_by_slashes(grid: list[str]) -> int:
    n = len(grid)
    dsu = DSU(4 * n * n)
    for r, row in enumerate(grid):
        for c, ch in enumerate(row):
            base = 4 * (r * n + c)  # 0 top, 1 right, 2 bottom, 3 left
            if ch != "\\":
                dsu.union(base, base + 3)
                dsu.union(base + 1, base + 2)
            if ch != "/":
                dsu.union(base, base + 1)
                dsu.union(base + 2, base + 3)
            if r:
                dsu.union(base, base - 4 * n + 2)
            if c:
                dsu.union(base + 3, base - 4 + 1)
    return dsu.count
