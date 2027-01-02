from collections import Counter, defaultdict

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

def minimum_hamming_distance(source: list[int], target: list[int], allowed_swaps: list[list[int]]) -> int:
    dsu = DSU(len(source))
    for a, b in allowed_swaps:
        dsu.union(a, b)
    have = defaultdict(Counter)
    for i, x in enumerate(source):
        have[dsu.find(i)][x] += 1
    mismatches = 0
    for i, x in enumerate(target):
        group = have[dsu.find(i)]
        if group[x]:
            group[x] -= 1
        else:
            mismatches += 1
    return mismatches
