from collections import Counter

def num_submatrix_sum_target(matrix: list[list[int]], target: int) -> int:
    rows, cols = len(matrix), len(matrix[0])
    total = 0
    for top in range(rows):
        column = [0] * cols
        for bottom in range(top, rows):
            seen, prefix = Counter([0]), 0
            for c in range(cols):
                column[c] += matrix[bottom][c]
                prefix += column[c]
                total += seen[prefix - target]
                seen[prefix] += 1
    return total
