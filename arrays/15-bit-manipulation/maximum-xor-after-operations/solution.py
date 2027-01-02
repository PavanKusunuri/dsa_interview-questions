from functools import reduce

def maximum_xor(nums: list[int]) -> int:
    return reduce(lambda a, b: a | b, nums, 0)
