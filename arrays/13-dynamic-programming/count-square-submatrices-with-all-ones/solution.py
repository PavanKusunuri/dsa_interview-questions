def count_squares(matrix: list[list[int]]) -> int:
    row = [0] * (len(matrix[0]) + 1)
    total = 0
    for line in matrix:
        diagonal = 0
        for c, v in enumerate(line, 1):
            above = row[c]
            row[c] = 1 + min(above, row[c - 1], diagonal) if v else 0
            diagonal = above
            total += row[c]
    return total
