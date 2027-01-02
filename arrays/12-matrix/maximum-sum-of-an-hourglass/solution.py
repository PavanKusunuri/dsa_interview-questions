def max_sum(grid: list[list[int]]) -> int:
    return max(sum(grid[r][c:c + 3]) + grid[r + 1][c + 1] + sum(grid[r + 2][c:c + 3])
               for r in range(len(grid) - 2) for c in range(len(grid[0]) - 2))
