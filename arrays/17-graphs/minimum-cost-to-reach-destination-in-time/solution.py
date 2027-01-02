from collections import defaultdict
from heapq import heappush, heappop
from math import inf

def min_cost(max_time: int, edges: list[list[int]], passing_fees: list[int]) -> int:
    graph = defaultdict(list)
    for a, b, t in edges:
        graph[a].append((b, t))
        graph[b].append((a, t))
    n = len(passing_fees)
    quickest = [inf] * n
    heap = [(passing_fees[0], 0, 0)]
    while heap:
        fee, time, city = heappop(heap)
        if city == n - 1:
            return fee
        if time >= quickest[city]:
            continue
        quickest[city] = time
        for other, t in graph[city]:
            if time + t <= max_time and time + t < quickest[other]:
                heappush(heap, (fee + passing_fees[other], time + t, other))
    return -1
