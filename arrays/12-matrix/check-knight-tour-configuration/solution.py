from itertools import pairwise

def check_valid_grid(grid: list[list[int]]) -> bool:
    if grid[0][0] != 0:
        return False
    cells = sorted((v, r, c) for r, row in enumerate(grid) for c, v in enumerate(row))
    return all(abs((r - x) * (c - y)) == 2 for (_, r, c), (_, x, y) in pairwise(cells))
