from functools import reduce

def single_number(nums: list[int]) -> list[int]:
    both = reduce(lambda a, b: a ^ b, nums)
    bit = both & -both
    first = reduce(lambda a, b: a ^ b, (x for x in nums if x & bit), 0)
    return [first, both ^ first]
