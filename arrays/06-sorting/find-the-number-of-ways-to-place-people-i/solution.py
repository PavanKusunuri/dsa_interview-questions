from math import inf

def number_of_pairs(points: list[list[int]]) -> int:
    ordered = sorted(points, key=lambda p: (p[0], -p[1]))
    total = 0
    for i, (_, top) in enumerate(ordered):
        best = -inf
        for _, y in ordered[i + 1:]:
            if best < y <= top:
                total += 1
                best = y
    return total
