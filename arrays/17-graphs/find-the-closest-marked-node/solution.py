from heapq import heappush, heappop
from math import inf

def minimum_distance(n, edges, s, marked):
    graph = [[] for _ in range(n)]
    for a, b, w in edges:
        graph[a].append((b, w))
    targets = set(marked)
    best = {s: 0}
    heap = [(0, s)]
    while heap:
        d, node = heappop(heap)
        if node in targets:
            return d
        if d > best[node]:
            continue
        for other, w in graph[node]:
            if d + w < best.get(other, inf):
                best[other] = d + w
                heappush(heap, (d + w, other))
    return -1
