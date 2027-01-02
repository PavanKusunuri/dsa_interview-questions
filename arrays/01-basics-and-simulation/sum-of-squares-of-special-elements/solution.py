def sum_of_squares(nums: list[int]) -> int:
    return sum(x * x for i, x in enumerate(nums, 1) if len(nums) % i == 0)
