from itertools import pairwise

def min_number_operations(target: list[int]) -> int:
    return target[0] + sum(max(0, b - a) for a, b in pairwise(target))
