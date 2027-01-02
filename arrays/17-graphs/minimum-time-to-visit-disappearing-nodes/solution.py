from heapq import heappush, heappop
from math import inf

def minimum_time(n: int, edges: list[list[int]], disappear: list[int]) -> list[int]:
    graph = [[] for _ in range(n)]
    for u, v, w in edges:
        graph[u].append((v, w))
        graph[v].append((u, w))
    best = [inf] * n
    best[0] = 0
    heap = [(0, 0)]
    while heap:
        time, u = heappop(heap)
        if time > best[u]:
            continue
        for v, w in graph[u]:
            if time + w < min(best[v], disappear[v]):
                best[v] = time + w
                heappush(heap, (best[v], v))
    return [-1 if t == inf else t for t in best]
