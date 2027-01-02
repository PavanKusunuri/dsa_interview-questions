from functools import reduce

def even_number_bitwise_o_rs(nums: list[int]) -> int:
    return reduce(lambda a, b: a | b, (x for x in nums if x % 2 == 0), 0)
