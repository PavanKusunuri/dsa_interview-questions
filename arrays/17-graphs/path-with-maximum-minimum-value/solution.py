from heapq import heappush, heappop

def maximum_minimum_path(grid):
    m, n = len(grid), len(grid[0])
    heap = [(-grid[0][0], 0, 0)]
    seen = {(0, 0)}
    score = grid[0][0]
    while heap:
        value, r, c = heappop(heap)
        score = min(score, -value)
        if (r, c) == (m - 1, n - 1):
            return score
        for a, b in ((r + 1, c), (r - 1, c), (r, c + 1), (r, c - 1)):
            if 0 <= a < m and 0 <= b < n and (a, b) not in seen:
                seen.add((a, b))
                heappush(heap, (-grid[a][b], a, b))
