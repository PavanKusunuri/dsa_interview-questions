def max_adjacent_distance(nums: list[int]) -> int:
    return max(abs(nums[i] - nums[i - 1]) for i in range(len(nums)))
