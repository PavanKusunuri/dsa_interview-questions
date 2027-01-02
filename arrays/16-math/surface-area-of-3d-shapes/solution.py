def surface_area(grid: list[list[int]]) -> int:
    total = 0
    for r, row in enumerate(grid):
        for c, v in enumerate(row):
            if v:
                total += 4 * v + 2
            if r:
                total -= 2 * min(v, grid[r - 1][c])
            if c:
                total -= 2 * min(v, row[c - 1])
    return total
