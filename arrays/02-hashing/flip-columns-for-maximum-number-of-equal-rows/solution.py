from collections import Counter

def max_equal_rows_after_flips(matrix: list[list[int]]) -> int:
    return max(Counter(tuple(v ^ row[0] for v in row) for row in matrix).values())
