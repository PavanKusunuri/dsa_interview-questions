from itertools import accumulate

def first_stable_index(nums: list[int], k: int) -> int:
    suffix = list(accumulate(reversed(nums), min))[::-1]
    top = 0
    for i, x in enumerate(nums):
        top = max(top, x)
        if top - suffix[i] <= k:
            return i
    return -1
