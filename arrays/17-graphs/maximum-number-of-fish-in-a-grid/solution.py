def find_max_fish(grid: list[list[int]]) -> int:
    rows, cols = len(grid), len(grid[0])
    seen = set()

    def fill(r, c):
        if not (0 <= r < rows and 0 <= c < cols) or not grid[r][c] or (r, c) in seen:
            return 0
        seen.add((r, c))
        return grid[r][c] + fill(r + 1, c) + fill(r - 1, c) + fill(r, c + 1) + fill(r, c - 1)

    return max(fill(r, c) for r in range(rows) for c in range(cols))
