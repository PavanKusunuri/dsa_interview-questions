def cyclic_shift(n: int, grid: list[list[int]], rowShift: list[int], colShift: list[int]) -> list[list[int]]:
    rows = [row[s:] + row[:s] for row, s in zip(grid, rowShift)]
    return [[rows[(i + colShift[j]) % n][j] for j in range(n)] for i in range(n)]
