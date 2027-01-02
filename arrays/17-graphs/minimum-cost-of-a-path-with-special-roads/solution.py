from heapq import heappush, heappop
from math import inf

def minimum_cost(start: list[int], target: list[int], special_roads: list[list[int]]) -> int:
    best = {}
    answer = inf
    heap = [(0, start[0], start[1])]
    while heap:
        cost, x, y = heappop(heap)
        if cost > best.get((x, y), inf):
            continue
        answer = min(answer, cost + abs(target[0] - x) + abs(target[1] - y))
        for x1, y1, x2, y2, fee in special_roads:
            new = cost + abs(x1 - x) + abs(y1 - y) + fee
            if new < best.get((x2, y2), inf):
                best[(x2, y2)] = new
                heappush(heap, (new, x2, y2))
    return answer
