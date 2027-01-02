from math import isqrt

def min_operations(nums: list[int]) -> int:
    top = 100100
    prime = [False, False] + [True] * (top - 2)
    for p in range(2, isqrt(top) + 1):
        if prime[p]:
            prime[p * p::p] = [False] * len(range(p * p, top, p))
    ahead = [0] * top
    for x in range(top - 2, -1, -1):
        ahead[x] = 0 if prime[x] else ahead[x + 1] + 1
    total = 0
    for i, x in enumerate(nums):
        if i % 2 == 0:
            total += ahead[x]
        elif prime[x]:
            total += 2 if x == 2 else 1
    return total
