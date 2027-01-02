def min_operations(nums: list[int], target: list[int]) -> int:
    return len({a for a, b in zip(nums, target) if a != b})
