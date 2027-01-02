def smallest_equal(nums: list[int]) -> int:
    return next((i for i, x in enumerate(nums) if i % 10 == x), -1)
