from math import gcd

def find_gcd(nums: list[int]) -> int:
    return gcd(min(nums), max(nums))
