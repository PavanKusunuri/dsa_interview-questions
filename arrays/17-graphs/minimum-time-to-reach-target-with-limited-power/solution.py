from heapq import heappush, heappop

def min_time_max_power(n: int, edges: list[list[int]], power: int, cost: list[int], source: int, target: int) -> list[int]:
    graph = [[] for _ in range(n)]
    for u, v, t in edges:
        graph[u].append((v, t))
    spare = [-1] * n
    heap = [(0, -power, source)]
    while heap:
        time, left, u = heappop(heap)
        left = -left
        if left <= spare[u]:
            continue
        spare[u] = left
        if u == target:
            return [time, left]
        if left >= cost[u]:
            for v, t in graph[u]:
                if left - cost[u] > spare[v]:
                    heappush(heap, (time + t, cost[u] - left, v))
    return [-1, -1]
