from itertools import pairwise

def add_rungs(rungs: list[int], dist: int) -> int:
    return sum((b - a - 1) // dist for a, b in pairwise([0, *rungs]))
