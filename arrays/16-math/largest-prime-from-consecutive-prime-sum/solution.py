from math import isqrt

def largest_prime(n: int) -> int:
    prime = [False, False] + [True] * (n - 1)
    for p in range(2, isqrt(n) + 1):
        if prime[p]:
            prime[p * p::p] = [False] * len(range(p * p, n + 1, p))
    total = best = 0
    for p in range(2, n + 1):
        if prime[p]:
            total += p
            if total > n:
                break
            if prime[total]:
                best = total
    return best
