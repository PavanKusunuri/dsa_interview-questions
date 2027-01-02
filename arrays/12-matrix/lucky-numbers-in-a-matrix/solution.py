def lucky_numbers(matrix: list[list[int]]) -> list[int]:
    return list({min(row) for row in matrix} & {max(col) for col in zip(*matrix)})
