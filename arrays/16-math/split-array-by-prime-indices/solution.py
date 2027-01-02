from math import isqrt

def split_array(nums: list[int]) -> int:
    n = len(nums)
    prime = [i > 1 for i in range(n)]
    for p in range(2, isqrt(n) + 1):
        if prime[p]:
            prime[p * p::p] = [False] * len(range(p * p, n, p))
    return abs(sum(x if flag else -x for x, flag in zip(nums, prime)))
