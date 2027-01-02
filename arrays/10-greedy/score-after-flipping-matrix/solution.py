def matrix_score(grid: list[list[int]]) -> int:
    rows, cols = len(grid), len(grid[0])
    total = 0
    for c in range(cols):
        same = sum(row[c] == row[0] for row in grid)  # ones once the first bit is set
        total += max(same, rows - same) << (cols - 1 - c)
    return total
