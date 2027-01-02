from functools import reduce
from math import gcd

def min_operations(nums: list[int], nums_divide: list[int]) -> int:
    common = reduce(gcd, nums_divide)
    for i, x in enumerate(sorted(nums)):
        if common % x == 0:
            return i
    return -1
