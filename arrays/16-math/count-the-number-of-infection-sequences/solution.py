from itertools import pairwise

def number_of_sequence(n: int, sick: list[int]) -> int:
    MOD = 10**9 + 7
    factorial_of = [1] * (n + 1)
    for i in range(2, n + 1):
        factorial_of[i] = factorial_of[i - 1] * i % MOD
    gaps = [sick[0], n - 1 - sick[-1]]
    inner = [b - a - 1 for a, b in pairwise(sick)]
    result = factorial_of[n - len(sick)]
    for g in gaps + inner:
        result = result * pow(factorial_of[g], -1, MOD) % MOD
    for g in inner:
        if g:
            result = result * pow(2, g - 1, MOD) % MOD
    return result
