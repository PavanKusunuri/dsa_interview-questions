def good_subsetof_binary_matrix(grid: list[list[int]]) -> list[int]:
    first = {}
    for i, row in enumerate(grid):
        mask = sum(bit << j for j, bit in enumerate(row))
        if not mask:
            return [i]
        first.setdefault(mask, i)
    for a in first:
        for b in first:
            if not a & b:
                return sorted((first[a], first[b]))
    return []
