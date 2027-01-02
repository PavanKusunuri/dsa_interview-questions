def max_moves(grid: list[list[int]]) -> int:
    m, n = len(grid), len(grid[0])
    rows = set(range(m))
    for c in range(1, n):
        rows = {x for r in rows for x in (r - 1, r, r + 1) if 0 <= x < m and grid[x][c] > grid[r][c - 1]}
        if not rows:
            return c - 1
    return n - 1
