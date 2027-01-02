from math import gcd

def minimum_splits(nums):
    parts, current = 1, 0
    for x in nums:
        current = gcd(current, x)
        if current == 1:
            parts += 1
            current = x
    return parts
