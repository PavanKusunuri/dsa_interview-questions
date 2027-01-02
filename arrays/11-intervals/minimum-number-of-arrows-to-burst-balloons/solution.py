from math import inf

def find_min_arrow_shots(points: list[list[int]]) -> int:
    arrows, last = 0, -inf
    for start, end in sorted(points, key=lambda p: p[1]):
        if start > last:
            arrows, last = arrows + 1, end
    return arrows
