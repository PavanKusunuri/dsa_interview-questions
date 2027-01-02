def unique_paths_i_i_i(grid: list[list[int]]) -> int:
    rows, cols = len(grid), len(grid[0])
    cells = [(r, c) for r in range(rows) for c in range(cols)]
    start = next((r, c) for r, c in cells if grid[r][c] == 1)
    open_cells = sum(grid[r][c] != -1 for r, c in cells)

    def walk(r, c, left):
        if not (0 <= r < rows and 0 <= c < cols) or grid[r][c] == -1:
            return 0
        if grid[r][c] == 2:
            return int(left == 1)
        old, grid[r][c] = grid[r][c], -1
        total = (walk(r + 1, c, left - 1) + walk(r - 1, c, left - 1)
                 + walk(r, c + 1, left - 1) + walk(r, c - 1, left - 1))
        grid[r][c] = old
        return total

    return walk(*start, open_cells)
