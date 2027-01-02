from heapq import heappush, heappop
from math import inf

def min_time_to_reach(moveTime: list[list[int]]) -> int:
    n, m = len(moveTime), len(moveTime[0])
    best = [[inf] * m for _ in range(n)]
    heap = [(0, 0, 0)]
    while heap:
        t, r, c = heappop(heap)
        if (r, c) == (n - 1, m - 1):
            return t
        if t > best[r][c]:
            continue
        step = 1 + (r + c) % 2
        for x, y in ((r + 1, c), (r - 1, c), (r, c + 1), (r, c - 1)):
            if 0 <= x < n and 0 <= y < m:
                arrive = max(t, moveTime[x][y]) + step
                if arrive < best[x][y]:
                    best[x][y] = arrive
                    heappush(heap, (arrive, x, y))
