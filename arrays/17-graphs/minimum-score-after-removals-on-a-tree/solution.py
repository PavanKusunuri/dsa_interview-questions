from itertools import combinations
from math import inf

def minimum_score(nums: list[int], edges: list[list[int]]) -> int:
    n = len(nums)
    graph = [[] for _ in range(n)]
    for a, b in edges:
        graph[a].append(b)
        graph[b].append(a)
    enter, leave, below = [0] * n, [0] * n, nums[:]
    clock = 0
    stack = [(0, -1, False)]
    while stack:
        node, parent, done = stack.pop()
        if done:
            leave[node] = clock
            if parent >= 0:
                below[parent] ^= below[node]
            continue
        enter[node] = clock
        clock += 1
        stack.append((node, parent, True))
        stack.extend((other, node, False) for other in graph[node] if other != parent)
    total = below[0]
    best = inf
    for a, b in combinations(range(1, n), 2):
        if enter[a] <= enter[b] < leave[a]:
            parts = (below[b], below[a] ^ below[b], total ^ below[a])
        elif enter[b] <= enter[a] < leave[b]:
            parts = (below[a], below[b] ^ below[a], total ^ below[b])
        else:
            parts = (below[a], below[b], total ^ below[a] ^ below[b])
        best = min(best, max(parts) - min(parts))
    return best
