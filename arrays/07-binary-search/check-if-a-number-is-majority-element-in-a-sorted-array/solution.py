from bisect import bisect_left

def is_majority_element(nums, target):
    first = bisect_left(nums, target)
    other = first + len(nums) // 2
    return other < len(nums) and nums[other] == target
