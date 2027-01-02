from functools import reduce

def longest_subsequence(nums: list[int]) -> int:
    if reduce(lambda a, b: a ^ b, nums):
        return len(nums)
    return len(nums) - 1 if any(nums) else 0
