from functools import lru_cache
from math import inf

def cherry_pickup(grid: list[list[int]]) -> int:
    n = len(grid)

    @lru_cache(None)
    def best(t, a, b):
        x, y = t - a, t - b
        if a >= n or b >= n or x >= n or y >= n or grid[a][x] < 0 or grid[b][y] < 0:
            return -inf
        gain = grid[a][x] + (grid[b][y] if a != b else 0)
        if t == 2 * n - 2:
            return gain
        return gain + max(best(t + 1, a + i, b + j) for i in (0, 1) for j in (0, 1))

    return max(0, best(0, 0, 0))
