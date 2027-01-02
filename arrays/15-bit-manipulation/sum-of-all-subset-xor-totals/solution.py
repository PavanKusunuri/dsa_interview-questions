from functools import reduce

def subset_x_o_r_sum(nums: list[int]) -> int:
    return reduce(lambda a, b: a | b, nums) << (len(nums) - 1)
