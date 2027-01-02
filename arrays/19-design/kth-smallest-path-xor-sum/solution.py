from bisect import insort
from collections import defaultdict

def kth_smallest(par: list[int], vals: list[int], queries: list[list[int]]) -> list[int]:
    n = len(par)
    children = [[] for _ in range(n)]
    for i in range(1, n):
        children[par[i]].append(i)
    order = [0]
    path = vals[:]
    for node in order:
        for child in children[node]:
            path[child] ^= path[node]
            order.append(child)
    asked = defaultdict(list)
    for j, (u, k) in enumerate(queries):
        asked[u].append((j, k))
    result = [-1] * len(queries)
    sets = [None] * n
    for node in reversed(order):
        groups = sorted((sets[c] for c in children[node]), key=lambda g: len(g[0]), reverse=True)
        values, present = groups[0] if groups else ([], set())
        extra = [v for other, _ in groups[1:] for v in other]
        extra.append(path[node])
        for v in extra:
            if v not in present:
                present.add(v)
                insort(values, v)
        sets[node] = (values, present)
        for j, k in asked[node]:
            if k <= len(values):
                result[j] = values[k - 1]
    return result
