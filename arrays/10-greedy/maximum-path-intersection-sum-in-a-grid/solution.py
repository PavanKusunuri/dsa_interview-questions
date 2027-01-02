from math import inf

def max_score(grid: list[list[int]]) -> int:
    best = max((x for row in grid[1:-1] for x in row[1:-1]), default=-inf)
    for line in [*grid, *zip(*grid)]:
        ending = line[0]
        for x in line[1:]:
            best = max(best, ending + x)
            ending = max(x, ending + x)
    return best
