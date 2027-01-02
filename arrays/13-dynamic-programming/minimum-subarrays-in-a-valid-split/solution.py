from math import inf

def minimum_subarray_split(nums):
    def primes(x):
        p = 2
        while p * p <= x:
            if x % p == 0:
                yield p
                while x % p == 0:
                    x //= p
            p += 1
        if x > 1:
            yield x

    start_cost = {}
    parts = 0
    for x in nums:
        factors = list(primes(x))
        for p in factors:
            start_cost[p] = min(start_cost.get(p, inf), parts)
        parts = min((start_cost[p] for p in factors), default=inf) + 1
    return parts if parts < inf else -1
