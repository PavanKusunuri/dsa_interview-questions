from heapq import heappush, heappop

def swim_in_water(grid: list[list[int]]) -> int:
    n = len(grid)
    heap = [(grid[0][0], 0, 0)]
    seen = {(0, 0)}
    while heap:
        level, r, c = heappop(heap)
        if r == c == n - 1:
            return level
        for i, j in ((r + 1, c), (r - 1, c), (r, c + 1), (r, c - 1)):
            if 0 <= i < n and 0 <= j < n and (i, j) not in seen:
                seen.add((i, j))
                heappush(heap, (max(level, grid[i][j]), i, j))
