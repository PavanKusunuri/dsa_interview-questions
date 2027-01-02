from math import inf

def minimum_difference(nums: list[int], k: int) -> int:
    ending, best = set(), inf
    for x in nums:
        ending = {v | x for v in ending} | {x}
        best = min(best, min(abs(k - v) for v in ending))
    return best
