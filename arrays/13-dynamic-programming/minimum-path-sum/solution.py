from math import inf

def min_path_sum(grid: list[list[int]]) -> int:
    row = [0] + [inf] * (len(grid[0]) - 1)
    for line in grid:
        for c, x in enumerate(line):
            row[c] = x + (min(row[c], row[c - 1]) if c else row[c])
    return row[-1]
