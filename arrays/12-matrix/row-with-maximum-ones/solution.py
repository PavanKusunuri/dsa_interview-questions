def row_and_maximum_ones(mat: list[list[int]]) -> list[int]:
    best = [0, 0]
    for i, row in enumerate(mat):
        if sum(row) > best[1]:
            best = [i, sum(row)]
    return best
