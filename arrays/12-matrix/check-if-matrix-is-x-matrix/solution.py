def check_x_matrix(grid: list[list[int]]) -> bool:
    n = len(grid)
    return all((v != 0) == (i == j or i + j == n - 1)
               for i, row in enumerate(grid) for j, v in enumerate(row))
