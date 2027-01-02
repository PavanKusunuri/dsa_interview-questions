from itertools import pairwise

def min_abs_diff(grid: list[list[int]], k: int) -> list[list[int]]:
    def smallest(r, c):
        values = sorted({grid[x][y] for x in range(r, r + k) for y in range(c, c + k)})
        return min((b - a for a, b in pairwise(values)), default=0)

    return [[smallest(r, c) for c in range(len(grid[0]) - k + 1)] for r in range(len(grid) - k + 1)]
