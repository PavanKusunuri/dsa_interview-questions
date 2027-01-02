def max_matrix_sum(matrix: list[list[int]]) -> int:
    values = [v for row in matrix for v in row]
    total = sum(map(abs, values))
    if sum(v < 0 for v in values) % 2:
        total -= 2 * min(map(abs, values))
    return total
