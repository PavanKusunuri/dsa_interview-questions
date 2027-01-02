def modified_matrix(matrix: list[list[int]]) -> list[list[int]]:
    top = [max(column) for column in zip(*matrix)]
    return [[top[c] if x == -1 else x for c, x in enumerate(row)] for row in matrix]
