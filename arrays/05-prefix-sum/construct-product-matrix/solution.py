def construct_product_matrix(grid: list[list[int]]) -> list[list[int]]:
    rows, cols = len(grid), len(grid[0])
    result = [[1] * cols for _ in range(rows)]
    running = 1
    for i in range(rows * cols):
        r, c = divmod(i, cols)
        result[r][c] = running
        running = running * grid[r][c] % 12345
    running = 1
    for i in range(rows * cols - 1, -1, -1):
        r, c = divmod(i, cols)
        result[r][c] = result[r][c] * running % 12345
        running = running * grid[r][c] % 12345
    return result
