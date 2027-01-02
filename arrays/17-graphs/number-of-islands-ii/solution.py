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
def num_islands2(m, n, positions):
    dsu = DSU(m * n)
    land = set()
    islands = 0
    result = []
    for r, c in positions:
        if (r, c) not in land:
            land.add((r, c))
            islands += 1
            for a, b in ((r + 1, c), (r - 1, c), (r, c + 1), (r, c - 1)):
                if (a, b) in land and dsu.union(r * n + c, a * n + b):
                    islands -= 1
        result.append(islands)
    return result
