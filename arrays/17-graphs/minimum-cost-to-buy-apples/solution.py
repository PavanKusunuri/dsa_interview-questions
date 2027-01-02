from heapq import heappush, heappop, heapify

def min_cost(n, roads, appleCost, k):
    graph = [[] for _ in range(n)]
    for a, b, cost in roads:
        graph[a - 1].append((b - 1, cost * (k + 1)))
        graph[b - 1].append((a - 1, cost * (k + 1)))
    best = appleCost[:]
    heap = [(c, i) for i, c in enumerate(best)]
    heapify(heap)
    while heap:
        total, node = heappop(heap)
        if total > best[node]:
            continue
        for other, weight in graph[node]:
            if total + weight < best[other]:
                best[other] = total + weight
                heappush(heap, (best[other], other))
    return best
