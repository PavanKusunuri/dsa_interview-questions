from itertools import pairwise

def satisfies_conditions(grid: list[list[int]]) -> bool:
    return all(row == grid[0] for row in grid) and all(a != b for a, b in pairwise(grid[0]))
