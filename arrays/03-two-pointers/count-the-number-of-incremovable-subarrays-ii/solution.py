from bisect import bisect_left

def incremovable_subarray_count(nums: list[int]) -> int:
    n = len(nums)
    end = 0
    while end + 1 < n and nums[end] < nums[end + 1]:
        end += 1
    if end == n - 1:
        return n * (n + 1) // 2
    total = end + 2
    j = n - 1
    while True:
        total += bisect_left(nums, nums[j], 0, end + 1) + 1
        if nums[j - 1] >= nums[j]:
            return total
        j -= 1
