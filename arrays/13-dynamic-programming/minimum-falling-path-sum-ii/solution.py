from heapq import nsmallest

def min_falling_path_sum(grid: list[list[int]]) -> int:
    best = grid[0]
    for row in grid[1:]:
        (a, i), (b, _) = nsmallest(2, ((v, c) for c, v in enumerate(best)))
        best = [v + (b if c == i else a) for c, v in enumerate(row)]
    return min(best)
