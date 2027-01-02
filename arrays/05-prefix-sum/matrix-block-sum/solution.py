def matrix_block_sum(mat: list[list[int]], k: int) -> list[list[int]]:
    rows, cols = len(mat), len(mat[0])
    p = [[0] * (cols + 1) for _ in range(rows + 1)]
    for r in range(rows):
        for c in range(cols):
            p[r + 1][c + 1] = mat[r][c] + p[r][c + 1] + p[r + 1][c] - p[r][c]

    def block(r, c):
        top, bottom = max(r - k, 0), min(r + k + 1, rows)
        left, right = max(c - k, 0), min(c + k + 1, cols)
        return p[bottom][right] - p[top][right] - p[bottom][left] + p[top][left]

    return [[block(r, c) for c in range(cols)] for r in range(rows)]
