from bisect import bisect_left
from math import isqrt

def prime_sub_operation(nums: list[int]) -> bool:
    primes = [p for p in range(2, 1000) if all(p % d for d in range(2, isqrt(p) + 1))]
    previous = 0
    for x in nums:
        if x <= previous:
            return False
        i = bisect_left(primes, x - previous)
        previous = x - primes[i - 1] if i else x
    return True
