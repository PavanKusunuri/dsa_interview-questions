from bisect import bisect_left, insort
from math import inf

def max_sum_submatrix(matrix: list[list[int]], k: int) -> int:
    rows, cols = len(matrix), len(matrix[0])
    best = -inf
    for left in range(cols):
        sums = [0] * rows
        for right in range(left, cols):
            for r in range(rows):
                sums[r] += matrix[r][right]
            seen, prefix = [0], 0
            for x in sums:
                prefix += x
                i = bisect_left(seen, prefix - k)
                if i < len(seen):
                    best = max(best, prefix - seen[i])
                insort(seen, prefix)
    return best
