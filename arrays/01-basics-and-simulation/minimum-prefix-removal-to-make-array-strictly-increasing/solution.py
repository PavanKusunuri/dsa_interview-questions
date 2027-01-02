def minimum_prefix_length(nums: list[int]) -> int:
    i = len(nums) - 1
    while i and nums[i - 1] < nums[i]:
        i -= 1
    return i
