from math import inf

def max_score(grid: list[list[int]]) -> int:
    above = [inf] * len(grid[0])
    best = -inf
    for row in grid:
        left = inf
        for c, v in enumerate(row):
            start = min(left, above[c])
            best = max(best, v - start)
            left = above[c] = min(start, v)
    return best
