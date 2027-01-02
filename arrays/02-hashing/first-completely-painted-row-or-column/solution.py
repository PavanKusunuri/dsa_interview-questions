def first_complete_index(arr: list[int], mat: list[list[int]]) -> int:
    m, n = len(mat), len(mat[0])
    where = {v: (r, c) for r, row in enumerate(mat) for c, v in enumerate(row)}
    rows, cols = [0] * m, [0] * n
    for i, v in enumerate(arr):
        r, c = where[v]
        rows[r] += 1
        cols[c] += 1
        if rows[r] == n or cols[c] == m:
            return i
