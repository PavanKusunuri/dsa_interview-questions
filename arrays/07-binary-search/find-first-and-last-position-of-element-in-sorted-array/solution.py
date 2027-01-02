from bisect import bisect_left

def search_range(nums: list[int], target: int) -> list[int]:
    start = bisect_left(nums, target)
    if start == len(nums) or nums[start] != target:
        return [-1, -1]
    return [start, bisect_left(nums, target + 1) - 1]
