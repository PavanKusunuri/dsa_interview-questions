def min_moves(nums: list[int]) -> int:
    return max(nums) * len(nums) - sum(nums)
