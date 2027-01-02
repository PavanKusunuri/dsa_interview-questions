def num_special(mat: list[list[int]]) -> int:
    rows = [sum(r) for r in mat]
    cols = [sum(c) for c in zip(*mat)]
    return sum(v and rows[r] == 1 and cols[c] == 1 for r, row in enumerate(mat) for c, v in enumerate(row))
