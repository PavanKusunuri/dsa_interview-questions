def distinct_prime_factors(nums: list[int]) -> int:
    primes = set()
    for x in set(nums):
        p = 2
        while p * p <= x:
            while x % p == 0:
                primes.add(p)
                x //= p
            p += 1
        if x > 1:
            primes.add(x)
    return len(primes)
