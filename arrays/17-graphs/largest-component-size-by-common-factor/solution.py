from collections import Counter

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

def largest_component_size(nums: list[int]) -> int:
    dsu = DSU(max(nums) + 1)
    for x in nums:
        rest, p = x, 2
        while p * p <= rest:
            if rest % p == 0:
                dsu.union(x, p)
                while rest % p == 0:
                    rest //= p
            p += 1
        if rest > 1:
            dsu.union(x, rest)
    return max(Counter(dsu.find(x) for x in nums).values())
