def alternating_sum(nums: list[int]) -> int:
    return sum(nums[::2]) - sum(nums[1::2])
