def maximal_square(matrix: list[list[str]]) -> int:
    row = [0] * (len(matrix[0]) + 1)
    side = 0
    for line in matrix:
        diagonal = 0
        for c, value in enumerate(line, 1):
            above = row[c]
            row[c] = 1 + min(above, row[c - 1], diagonal) if value == "1" else 0
            diagonal = above
            side = max(side, row[c])
    return side * side
