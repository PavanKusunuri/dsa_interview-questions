def island_perimeter(grid: list[list[int]]) -> int:
    total = 0
    for r, row in enumerate(grid):
        for c, v in enumerate(row):
            if v:
                total += 4 - 2 * (r > 0 and grid[r - 1][c]) - 2 * (c > 0 and row[c - 1])
    return total
