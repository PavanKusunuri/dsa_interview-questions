def multiply(mat1, mat2):
    rows = [[(c, v) for c, v in enumerate(row) if v] for row in mat2]
    result = [[0] * len(mat2[0]) for _ in mat1]
    for i, row in enumerate(mat1):
        for k, a in enumerate(row):
            if a:
                for j, b in rows[k]:
                    result[i][j] += a * b
    return result
