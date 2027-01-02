from heapq import heappush, heappop
from math import inf

def shortest_distance(maze, start, destination):
    m, n = len(maze), len(maze[0])
    best = {tuple(start): 0}
    heap = [(0, *start)]
    while heap:
        d, r, c = heappop(heap)
        if [r, c] == destination:
            return d
        if d > best[r, c]:
            continue
        for dr, dc in ((1, 0), (-1, 0), (0, 1), (0, -1)):
            a, b, steps = r, c, d
            while 0 <= a + dr < m and 0 <= b + dc < n and not maze[a + dr][b + dc]:
                a, b, steps = a + dr, b + dc, steps + 1
            if steps < best.get((a, b), inf):
                best[a, b] = steps
                heappush(heap, (steps, a, b))
    return -1
