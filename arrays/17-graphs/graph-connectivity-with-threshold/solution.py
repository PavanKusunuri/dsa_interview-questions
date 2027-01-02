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

def are_connected(n: int, threshold: int, queries: list[list[int]]) -> list[bool]:
    dsu = DSU(n + 1)
    for z in range(threshold + 1, n + 1):
        for multiple in range(2 * z, n + 1, z):
            dsu.union(z, multiple)
    return [dsu.find(a) == dsu.find(b) for a, b in queries]
