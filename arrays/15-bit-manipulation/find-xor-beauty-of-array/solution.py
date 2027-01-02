from functools import reduce

def xor_beauty(nums: list[int]) -> int:
    return reduce(lambda a, b: a ^ b, nums)
