from math import gcd

def find_g_c_d(nums: list[int]) -> int:
    return gcd(min(nums), max(nums))
