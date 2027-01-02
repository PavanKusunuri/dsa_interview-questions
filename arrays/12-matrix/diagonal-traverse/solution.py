from collections import defaultdict

def find_diagonal_order(mat: list[list[int]]) -> list[int]:
    diagonals = defaultdict(list)
    for r, row in enumerate(mat):
        for c, v in enumerate(row):
            diagonals[r + c].append(v)
    return [v for d in range(len(diagonals)) for v in (diagonals[d] if d % 2 else diagonals[d][::-1])]
