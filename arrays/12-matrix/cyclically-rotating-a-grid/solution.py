def rotate_grid(grid: list[list[int]], k: int) -> list[list[int]]:
    rows, cols = len(grid), len(grid[0])
    for d in range(min(rows, cols) // 2):
        cells = ([(d, c) for c in range(d, cols - d - 1)]
                 + [(r, cols - d - 1) for r in range(d, rows - d - 1)]
                 + [(rows - d - 1, c) for c in range(cols - d - 1, d, -1)]
                 + [(r, d) for r in range(rows - d - 1, d, -1)])
        values = [grid[r][c] for r, c in cells]
        shift = k % len(values)
        for (r, c), v in zip(cells, values[shift:] + values[:shift]):
            grid[r][c] = v
    return grid
