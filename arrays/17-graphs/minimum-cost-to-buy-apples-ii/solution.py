from heapq import heappush, heappop
from math import inf

def min_cost(n: int, prices: list[int], roads: list[list[int]]) -> list[int]:
    graph = [[] for _ in range(n)]
    for u, v, cost, tax in roads:
        graph[u].append((v, cost, cost * tax))
        graph[v].append((u, cost, cost * tax))

    def shortest(start, loaded, limit):
        distance = {start: 0}
        heap = [(0, start)]
        while heap:
            d, u = heappop(heap)
            if d > distance[u]:
                continue
            for v, empty, full in graph[u]:
                through = d + (full if loaded else empty)
                if through < min(limit, distance.get(v, inf)):
                    distance[v] = through
                    heappush(heap, (through, v))
        return distance

    result = []
    for i, price in enumerate(prices):
        out = shortest(i, False, price)
        home = shortest(i, True, price)
        result.append(min(prices[j] + d + home[j] for j, d in out.items() if j in home))
    return result
