def get_maximum_gold(grid: list[list[int]]) -> int:
    rows, cols = len(grid), len(grid[0])

    def dig(r, c):
        if not (0 <= r < rows and 0 <= c < cols and grid[r][c]):
            return 0
        gold, grid[r][c] = grid[r][c], 0
        best = max(dig(r + 1, c), dig(r - 1, c), dig(r, c + 1), dig(r, c - 1))
        grid[r][c] = gold
        return gold + best

    return max(dig(r, c) for r in range(rows) for c in range(cols))
