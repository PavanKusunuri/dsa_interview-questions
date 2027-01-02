from collections import Counter

def min_swaps(nums: list[int], forbidden: list[int]) -> int:
    n = len(nums)
    if max((Counter(nums) + Counter(forbidden)).values()) > n:
        return -1
    bad = Counter(a for a, b in zip(nums, forbidden) if a == b)
    return max(max(bad.values(), default=0), (sum(bad.values()) + 1) // 2)
