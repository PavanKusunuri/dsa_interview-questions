from math import isqrt

def find_prime_pairs(n: int) -> list[list[int]]:
    prime = [False, False] + [True] * (n - 1)
    for p in range(2, isqrt(n) + 1):
        if prime[p]:
            prime[p * p::p] = [False] * len(range(p * p, n + 1, p))
    return [[x, n - x] for x in range(2, n // 2 + 1) if prime[x] and prime[n - x]]
