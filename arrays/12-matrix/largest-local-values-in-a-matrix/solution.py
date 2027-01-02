def largest_local(grid: list[list[int]]) -> list[list[int]]:
    n = len(grid)
    return [[max(grid[r + i][c + j] for i in range(3) for j in range(3)) for c in range(n - 2)]
            for r in range(n - 2)]
