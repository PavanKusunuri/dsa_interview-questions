def reverse_submatrix(grid: list[list[int]], x: int, y: int, k: int) -> list[list[int]]:
    result = [row[:] for row in grid]
    for i in range(k):
        result[x + i][y:y + k] = grid[x + k - 1 - i][y:y + k]
    return result
