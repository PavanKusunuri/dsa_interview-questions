from math import inf

def grid_game(grid: list[list[int]]) -> int:
    top, bottom, best = sum(grid[0]), 0, inf
    for a, b in zip(*grid):
        top -= a
        best = min(best, max(top, bottom))
        bottom += b
    return best
