def min_operations(nums: list[int], k: int) -> int:
    return sum(x < k for x in nums)
