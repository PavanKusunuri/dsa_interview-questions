from itertools import pairwise

def max_turbulence_size(arr: list[int]) -> int:
    best = up = down = 1
    for a, b in pairwise(arr):
        up, down = (down + 1 if b > a else 1), (up + 1 if b < a else 1)
        best = max(best, up, down)
    return best
