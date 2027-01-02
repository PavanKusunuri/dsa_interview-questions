from collections import Counter
from heapq import nlargest

def max_activated(points: list[list[int]]) -> int:
    parent = {}

    def find(x):
        while parent.setdefault(x, x) != x:
            parent[x] = parent[parent[x]]
            x = parent[x]
        return x

    for x, y in points:
        parent[find((0, x))] = find((1, y))
    sizes = Counter(find((0, x)) for x, _ in points)
    return sum(nlargest(2, sizes.values())) + 1
