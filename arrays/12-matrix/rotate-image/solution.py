def rotate(matrix: list[list[int]]) -> None:
    matrix.reverse()
    for r in range(len(matrix)):
        for c in range(r):
            matrix[r][c], matrix[c][r] = matrix[c][r], matrix[r][c]
