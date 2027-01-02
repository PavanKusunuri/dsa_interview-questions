def restore_matrix(row_sum: list[int], col_sum: list[int]) -> list[list[int]]:
    rows, cols = list(row_sum), list(col_sum)
    result = [[0] * len(cols) for _ in rows]
    r = c = 0
    while r < len(rows) and c < len(cols):
        value = min(rows[r], cols[c])
        result[r][c] = value
        rows[r] -= value
        cols[c] -= value
        if rows[r]:
            c += 1
        else:
            r += 1
    return result
