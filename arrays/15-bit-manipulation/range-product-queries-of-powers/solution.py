from itertools import accumulate

def product_queries(n: int, queries: list[list[int]]) -> list[int]:
    prefix = [0, *accumulate(i for i in range(31) if n >> i & 1)]
    return [pow(2, prefix[r + 1] - prefix[l], 10**9 + 7) for l, r in queries]
