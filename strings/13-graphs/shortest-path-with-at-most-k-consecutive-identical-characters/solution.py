from heapq import heappop, heappush

def shortest_path(n: int, edges: list[list[int]], labels: str, k: int) -> int:
    graph = [[] for _ in range(n)]
    for u, v, cost in edges:
        graph[u].append((v, cost))
    shortest_run = [k + 1] * n
    heap = [(0, 1, 0)]
    while heap:
        distance, run, u = heappop(heap)
        if u == n - 1:
            return distance
        if run >= shortest_run[u]:
            continue
        shortest_run[u] = run
        for v, cost in graph[u]:
            new_run = run + 1 if labels[u] == labels[v] else 1
            if new_run <= k and new_run < shortest_run[v]:
                heappush(heap, (distance + cost, new_run, v))
    return -1
