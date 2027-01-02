from bisect import bisect_left, bisect_right

def maximum_count(nums: list[int]) -> int:
    return max(bisect_left(nums, 0), len(nums) - bisect_right(nums, 0))
