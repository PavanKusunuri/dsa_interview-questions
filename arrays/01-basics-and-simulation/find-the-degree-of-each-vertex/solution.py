def find_degrees(matrix: list[list[int]]) -> list[int]:
    return [sum(row) for row in matrix]
