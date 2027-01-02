from math import inf

def closest_to_target(arr: list[int], target: int) -> int:
    ending, best = set(), inf
    for x in arr:
        ending = {x} | {v & x for v in ending}
        best = min(best, min(abs(v - target) for v in ending))
    return best
