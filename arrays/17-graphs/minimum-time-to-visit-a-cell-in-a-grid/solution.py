from heapq import heappush, heappop

def minimum_time(grid: list[list[int]]) -> int:
    if grid[0][1] > 1 and grid[1][0] > 1:
        return -1
    rows, cols = len(grid), len(grid[0])
    heap, seen = [(0, 0, 0)], {(0, 0)}
    while heap:
        t, r, c = heappop(heap)
        if r == rows - 1 and c == cols - 1:
            return t
        for x, y in ((r + 1, c), (r - 1, c), (r, c + 1), (r, c - 1)):
            if 0 <= x < rows and 0 <= y < cols and (x, y) not in seen:
                seen.add((x, y))
                arrive = max(t + 1, grid[x][y] + (grid[x][y] - t - 1) % 2)
                heappush(heap, (arrive, x, y))
    return -1
