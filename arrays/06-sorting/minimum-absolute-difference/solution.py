from itertools import pairwise

def minimum_abs_difference(arr: list[int]) -> list[list[int]]:
    s = sorted(arr)
    least = min(b - a for a, b in pairwise(s))
    return [[a, b] for a, b in pairwise(s) if b - a == least]
