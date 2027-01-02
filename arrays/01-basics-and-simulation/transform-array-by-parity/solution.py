def transform_array(nums: list[int]) -> list[int]:
    odd = sum(x % 2 for x in nums)
    return [0] * (len(nums) - odd) + [1] * odd
