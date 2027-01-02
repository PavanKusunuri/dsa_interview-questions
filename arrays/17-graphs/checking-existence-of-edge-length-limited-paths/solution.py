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

def distance_limited_paths_exist(n: int, edge_list: list[list[int]], queries: list[list[int]]) -> list[bool]:
    edges = sorted(edge_list, key=lambda e: e[2])
    dsu = DSU(n)
    result = [False] * len(queries)
    i = 0
    for q in sorted(range(len(queries)), key=lambda q: queries[q][2]):
        a, b, limit = queries[q]
        while i < len(edges) and edges[i][2] < limit:
            dsu.union(edges[i][0], edges[i][1])
            i += 1
        result[q] = dsu.find(a) == dsu.find(b)
    return result
