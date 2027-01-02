from itertools import pairwise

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

def num_of_ways(nums: list[int]) -> int:
    MOD = 10**9 + 7
    n = len(nums)
    choose = [[1]]
    for i in range(1, n):
        last = choose[-1]
        choose.append([1] + [(a + b) % MOD for a, b in pairwise(last)] + [1])
    dsu = DSU(n + 2)
    size, ways = [0] * (n + 2), [1] * (n + 2)
    for v in reversed(nums):
        parts = [dsu.find(u) for u in (v - 1, v + 1) if size[dsu.find(u)]]
        left = size[parts[0]] if parts else 0
        total = sum(size[p] for p in parts)
        count = choose[total][left]
        for p in parts:
            count = count * ways[p] % MOD
        for p in parts:
            dsu.union(v, p)
        root = dsu.find(v)
        size[root], ways[root] = total + 1, count
    return (ways[dsu.find(nums[0])] - 1) % MOD
