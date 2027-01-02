def min_falling_path_sum(matrix: list[list[int]]) -> int:
    best = matrix[0]
    for row in matrix[1:]:
        best = [x + min(best[max(c - 1, 0):c + 2]) for c, x in enumerate(row)]
    return min(best)
