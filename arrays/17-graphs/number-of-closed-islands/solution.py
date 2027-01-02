def closed_island(grid: list[list[int]]) -> int:
    rows, cols = len(grid), len(grid[0])

    def closed(r, c):
        if not (0 <= r < rows and 0 <= c < cols):
            return False
        if grid[r][c]:
            return True
        grid[r][c] = 1
        sides = [closed(r + 1, c), closed(r - 1, c), closed(r, c + 1), closed(r, c - 1)]
        return all(sides)

    return sum(closed(r, c) for r in range(rows) for c in range(cols) if not grid[r][c])
