from math import isqrt

def maximum_prime_difference(nums: list[int]) -> int:
    primes = {p for p in range(2, 101) if all(p % d for d in range(2, isqrt(p) + 1))}
    spots = [i for i, x in enumerate(nums) if x in primes]
    return spots[-1] - spots[0]
