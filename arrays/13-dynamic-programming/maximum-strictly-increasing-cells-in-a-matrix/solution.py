from collections import defaultdict

def max_increasing_cells(mat: list[list[int]]) -> int:
    groups = defaultdict(list)
    for r, row in enumerate(mat):
        for c, v in enumerate(row):
            groups[v].append((r, c))
    rows, cols = [0] * len(mat), [0] * len(mat[0])
    for v in sorted(groups):
        lengths = [max(rows[r], cols[c]) + 1 for r, c in groups[v]]
        for (r, c), length in zip(groups[v], lengths):
            rows[r] = max(rows[r], length)
            cols[c] = max(cols[c], length)
    return max(rows)
