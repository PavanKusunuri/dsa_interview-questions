from itertools import pairwise

def can_make_arithmetic_progression(arr: list[int]) -> bool:
    s = sorted(arr)
    return len({b - a for a, b in pairwise(s)}) == 1
