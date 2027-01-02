def minimum_swaps(nums: list[int]) -> int:
    return nums[:len(nums) - nums.count(0)].count(0)
