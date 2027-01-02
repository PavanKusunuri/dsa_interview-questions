from functools import reduce

def single_number(nums: list[int]) -> int:
    return reduce(lambda a, b: a ^ b, nums)
