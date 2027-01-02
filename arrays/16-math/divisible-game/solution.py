from math import inf

def divisible_game(nums: list[int]) -> int:
    primes = set()
    for x in set(nums):
        d = 2
        while d * d <= x:
            if x % d == 0:
                primes.add(d)
                while x % d == 0:
                    x //= d
            d += 1
        if x > 1:
            primes.add(x)
    best, k = (-inf, 2) if primes else (-1, 2)
    for p in sorted(primes):
        running = top = -inf
        for x in nums:
            value = -x if x % p else x
            running = value + (running if running > 0 else 0)
            if running > top:
                top = running
        if top > best:
            best, k = top, p
    return best * k % (10**9 + 7)
