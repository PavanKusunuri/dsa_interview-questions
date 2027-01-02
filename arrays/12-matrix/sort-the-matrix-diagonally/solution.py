from collections import defaultdict

def diagonal_sort(mat: list[list[int]]) -> list[list[int]]:
    diagonals = defaultdict(list)
    for r, row in enumerate(mat):
        for c, v in enumerate(row):
            diagonals[r - c].append(v)
    for values in diagonals.values():
        values.sort(reverse=True)
    return [[diagonals[r - c].pop() for c in range(len(mat[0]))] for r in range(len(mat))]
