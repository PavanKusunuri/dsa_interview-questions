from itertools import combinations

def maximum_rows(matrix: list[list[int]], num_select: int) -> int:
    rows = [sum(v << j for j, v in enumerate(row)) for row in matrix]
    best = 0
    for chosen in combinations(range(len(matrix[0])), num_select):
        mask = sum(1 << j for j in chosen)
        best = max(best, sum(row & mask == row for row in rows))
    return best
