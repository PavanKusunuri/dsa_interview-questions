def reconstruct_matrix(upper: int, lower: int, colsum: list[int]) -> list[list[int]]:
    twos = colsum.count(2)
    upper -= twos
    lower -= twos
    if upper < 0 or lower < 0 or upper + lower != colsum.count(1):
        return []
    top, bottom = [], []
    for s in colsum:
        first = s == 2 or (s == 1 and upper > 0)
        if s == 1 and first:
            upper -= 1
        top.append(int(first))
        bottom.append(s - first)
    return [top, bottom]
