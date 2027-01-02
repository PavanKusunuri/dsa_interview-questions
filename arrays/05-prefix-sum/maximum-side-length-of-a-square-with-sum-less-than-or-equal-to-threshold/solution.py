def max_side_length(mat: list[list[int]], threshold: int) -> int:
    rows, cols = len(mat), len(mat[0])
    p = [[0] * (cols + 1) for _ in range(rows + 1)]
    side = 0
    for r in range(1, rows + 1):
        for c in range(1, cols + 1):
            p[r][c] = mat[r - 1][c - 1] + p[r - 1][c] + p[r][c - 1] - p[r - 1][c - 1]
            k = side + 1
            if r >= k and c >= k and p[r][c] - p[r - k][c] - p[r][c - k] + p[r - k][c - k] <= threshold:
                side = k
    return side
