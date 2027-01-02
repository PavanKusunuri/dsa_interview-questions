from functools import reduce

def maximum_x_o_r(nums: list[int]) -> int:
    return reduce(lambda a, b: a | b, nums, 0)
