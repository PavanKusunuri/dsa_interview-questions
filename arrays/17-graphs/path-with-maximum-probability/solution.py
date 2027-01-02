from collections import defaultdict
from heapq import heappush, heappop

def max_probability(n: int, edges: list[list[int]], succ_prob: list[float], start_node: int, end_node: int) -> float:
    graph = defaultdict(list)
    for (a, b), p in zip(edges, succ_prob):
        graph[a].append((b, p))
        graph[b].append((a, p))
    best = [0.0] * n
    best[start_node] = 1.0
    heap = [(-1.0, start_node)]
    while heap:
        p, node = heappop(heap)
        p = -p
        if node == end_node:
            return p
        if p < best[node]:
            continue
        for other, edge in graph[node]:
            if p * edge > best[other]:
                best[other] = p * edge
                heappush(heap, (-best[other], other))
    return 0.0
