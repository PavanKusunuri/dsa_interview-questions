from math import comb

def value_after_k_seconds(n: int, k: int) -> int:
    return comb(n + k - 1, k) % (10**9 + 7)
