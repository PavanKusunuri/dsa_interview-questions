from itertools import accumulate

def xor_queries(arr: list[int], queries: list[list[int]]) -> list[int]:
    prefix = [0, *accumulate(arr, lambda a, b: a ^ b)]
    return [prefix[r + 1] ^ prefix[l] for l, r in queries]
