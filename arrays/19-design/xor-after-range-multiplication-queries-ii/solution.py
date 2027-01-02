from collections import defaultdict
from functools import reduce
from math import isqrt

def xor_after_queries(nums: list[int], queries: list[list[int]]) -> int:
    MOD = 10**9 + 7
    n = len(nums)
    a = nums[:]
    limit = isqrt(n) + 1
    small = defaultdict(list)
    for left, right, step, v in queries:
        if step >= limit:
            for i in range(left, right + 1, step):
                a[i] = a[i] * v % MOD
        else:
            small[step].append((left, right, v))
    for step, group in small.items():
        factor = [1] * n
        for left, right, v in group:
            factor[left] = factor[left] * v % MOD
            stop = left + ((right - left) // step + 1) * step
            if stop < n:
                factor[stop] = factor[stop] * pow(v, -1, MOD) % MOD
        for i in range(n):
            if i >= step:
                factor[i] = factor[i] * factor[i - step] % MOD
            if factor[i] != 1:
                a[i] = a[i] * factor[i] % MOD
    return reduce(lambda x, y: x ^ y, a)
