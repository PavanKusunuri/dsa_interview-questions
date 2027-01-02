from collections import Counter
from math import isqrt

def sum_of_ancestors(n: int, edges: list[list[int]], nums: list[int]) -> int:
    top = max(nums)
    part = [1] * (top + 1)
    factor = list(range(top + 1))
    for p in range(isqrt(top), 1, -1):
        factor[p * p::p] = [p] * len(range(p * p, top + 1, p))
    for x in range(2, top + 1):
        p = factor[x]
        rest = part[x // p]
        part[x] = rest // p if rest % p == 0 else rest * p
    adjacent = [[] for _ in range(n)]
    for u, v in edges:
        adjacent[u].append(v)
        adjacent[v].append(u)
    seen = Counter()
    total = 0
    stack = [(0, -1, False)]
    while stack:
        node, parent, leaving = stack.pop()
        key = part[nums[node]]
        if leaving:
            seen[key] -= 1
            continue
        total += seen[key]
        seen[key] += 1
        stack.append((node, parent, True))
        stack += [(child, node, False) for child in adjacent[node] if child != parent]
    return total
