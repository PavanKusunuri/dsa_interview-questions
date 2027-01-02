def has_trailing_zeros(nums: list[int]) -> bool:
    return sum(x % 2 == 0 for x in nums) >= 2
