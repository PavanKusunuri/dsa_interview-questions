def min_score(grid):
    rows = [0] * len(grid)
    cols = [0] * len(grid[0])
    result = [[0] * len(grid[0]) for _ in grid]
    for value, r, c in sorted((v, r, c) for r, row in enumerate(grid) for c, v in enumerate(row)):
        result[r][c] = rows[r] = cols[c] = 1 + max(rows[r], cols[c])
    return result
