from itertools import combinations

def largest_square_area(bottomLeft: list[list[int]], topRight: list[list[int]]) -> int:
    best = 0
    for (a, b), (c, d) in combinations(zip(bottomLeft, topRight), 2):
        width = min(b[0], d[0]) - max(a[0], c[0])
        height = min(b[1], d[1]) - max(a[1], c[1])
        best = max(best, min(width, height))
    return best * best
