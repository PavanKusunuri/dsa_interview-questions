from math import inf

def min_swaps(nums: list[int]) -> int:
    evens = [i for i, x in enumerate(nums) if x % 2 == 0]
    e, o = len(evens), len(nums) - len(evens)
    if abs(e - o) > 1:
        return -1
    best = inf
    for start, needed in ((0, (len(nums) + 1) // 2), (1, len(nums) // 2)):
        if e == needed:
            best = min(best, sum(abs(p - (start + 2 * i)) for i, p in enumerate(evens)))
    return best
