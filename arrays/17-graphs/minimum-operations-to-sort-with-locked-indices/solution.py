from bisect import bisect_left, insort

def min_operations(nums: list[int], locked: list[int], k: int) -> int:
    n = len(nums)
    needed = set()
    top = 0
    for i in range(n - 1):
        top = max(top, nums[i])
        if top > i + 1:
            needed |= {i, i + 1}
    unlocks = sum(locked[i] for i in needed)
    if unlocks > k:
        return -1
    seen = []
    swaps = 0
    for x in nums:
        swaps += len(seen) - bisect_left(seen, x)
        insort(seen, x)
    return swaps + unlocks
