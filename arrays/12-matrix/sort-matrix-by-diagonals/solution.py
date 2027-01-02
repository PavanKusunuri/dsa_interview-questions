def sort_matrix(grid: list[list[int]]) -> list[list[int]]:
    n = len(grid)
    result = [row[:] for row in grid]
    for d in range(1 - n, n):
        cells = [(r, r - d) for r in range(n) if 0 <= r - d < n]
        values = sorted((grid[r][c] for r, c in cells), reverse=d >= 0)
        for (r, c), v in zip(cells, values):
            result[r][c] = v
    return result
