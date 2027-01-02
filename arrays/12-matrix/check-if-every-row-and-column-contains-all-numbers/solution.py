def check_valid(matrix: list[list[int]]) -> bool:
    n = len(matrix)
    return all(len(set(line)) == n for line in [*matrix, *zip(*matrix)])
