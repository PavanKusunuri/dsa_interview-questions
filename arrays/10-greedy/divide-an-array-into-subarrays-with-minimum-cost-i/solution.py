def minimum_cost(nums: list[int]) -> int:
    return nums[0] + sum(sorted(nums[1:])[:2])
