from collections import defaultdict

def minimum_distance(nums: list[int]) -> int:
    positions = defaultdict(list)
    best = -1
    for i, x in enumerate(nums):
        where = positions[x]
        where.append(i)
        if len(where) >= 3:
            span = 2 * (i - where[-3])
            best = span if best < 0 else min(best, span)
    return best
