def odd_cells(m: int, n: int, indices: list[list[int]]) -> int:
    rows, cols = [0] * m, [0] * n
    for r, c in indices:
        rows[r] ^= 1
        cols[c] ^= 1
    a, b = sum(rows), sum(cols)
    return a * (n - b) + (m - a) * b
