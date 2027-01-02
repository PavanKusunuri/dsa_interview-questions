def leftmost_column_with_one(binary_matrix):
    # LeetCode passes a BinaryMatrix object; the tests pass a list of rows
    if isinstance(binary_matrix, list):
        grid = binary_matrix
        rows, cols = len(grid), len(grid[0])

        def get(r, c):
            return grid[r][c]
    else:
        rows, cols = binary_matrix.dimensions()
        get = binary_matrix.get
    row, col = 0, cols - 1
    while row < rows and col >= 0:
        if get(row, col):
            col -= 1
        else:
            row += 1
    return col + 1 if col < cols - 1 else -1
