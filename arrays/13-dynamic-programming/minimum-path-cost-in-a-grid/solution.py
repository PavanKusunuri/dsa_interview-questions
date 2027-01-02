from itertools import pairwise

def min_path_cost(grid: list[list[int]], move_cost: list[list[int]]) -> int:
    best = grid[0][:]
    for above, row in pairwise(grid):
        best = [value + min(best[j] + move_cost[above[j]][c] for j in range(len(above)))
                for c, value in enumerate(row)]
    return min(best)
