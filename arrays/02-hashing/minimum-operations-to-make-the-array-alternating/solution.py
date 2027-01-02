from collections import Counter

def minimum_operations(nums: list[int]) -> int:
    even = Counter(nums[::2]).most_common(2) + [(0, 0)]
    odd = Counter(nums[1::2]).most_common(2) + [(0, 0)]
    keep = max(a + b for x, a in even for y, b in odd if x != y or x == 0)
    return len(nums) - keep
