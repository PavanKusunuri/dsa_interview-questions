from collections import defaultdict
from itertools import accumulate

def count_local_maximums(matrix: list[list[int]]) -> int:
    n, m = len(matrix), len(matrix[0])
    cells = defaultdict(list)
    for r, row in enumerate(matrix):
        for c, x in enumerate(row):
            if x:
                cells[x].append((r, c))
    total = 0
    for x, where in cells.items():
        prefix = [[0] * (m + 1)]
        for row in matrix:
            run = accumulate((v > x for v in row), initial=0)
            prefix.append([a + b for a, b in zip(prefix[-1], run)])
        for r, c in where:
            top, bottom = max(0, r - x), min(n, r + x + 1)
            left, right = max(0, c - x), min(m, c + x + 1)
            bigger = prefix[bottom][right] - prefix[top][right] - prefix[bottom][left] + prefix[top][left]
            for a in (r - x, r + x):
                for b in (c - x, c + x):
                    if 0 <= a < n and 0 <= b < m and matrix[a][b] > x:
                        bigger -= 1
            total += not bigger
    return total
