from collections import Counter
from math import isqrt

def check_prime_frequency(nums: list[int]) -> bool:
    return any(c > 1 and all(c % d for d in range(2, isqrt(c) + 1)) for c in Counter(nums).values())
