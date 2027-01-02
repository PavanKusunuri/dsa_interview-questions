from math import gcd

def is_good_array(nums: list[int]) -> bool:
    return gcd(*nums) == 1
