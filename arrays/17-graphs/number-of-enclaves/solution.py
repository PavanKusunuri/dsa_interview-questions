def num_enclaves(grid: list[list[int]]) -> int:
    rows, cols = len(grid), len(grid[0])
    stack = [(r, c) for r in range(rows) for c in range(cols)
             if r in (0, rows - 1) or c in (0, cols - 1)]
    while stack:
        r, c = stack.pop()
        if 0 <= r < rows and 0 <= c < cols and grid[r][c]:
            grid[r][c] = 0
            stack += [(r + 1, c), (r - 1, c), (r, c + 1), (r, c - 1)]
    return sum(map(sum, grid))
