from math import isqrt

def non_special_count(l: int, r: int) -> int:
    limit = isqrt(r)
    prime = [False, False] + [True] * limit
    for p in range(2, isqrt(limit) + 1):
        if prime[p]:
            prime[p * p::p] = [False] * len(range(p * p, len(prime), p))
    special = sum(prime[p] and p * p >= l for p in range(2, limit + 1))
    return r - l + 1 - special
