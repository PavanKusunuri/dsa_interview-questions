from itertools import pairwise

def count_matching_subarrays(nums: list[int], pattern: list[int]) -> int:
    m = len(pattern)
    fail = [0] * m
    k = 0
    for i in range(1, m):
        while k and pattern[i] != pattern[k]:
            k = fail[k - 1]
        k += pattern[i] == pattern[k]
        fail[i] = k
    total = k = 0
    for a, b in pairwise(nums):
        sign = (b > a) - (b < a)
        while k and sign != pattern[k]:
            k = fail[k - 1]
        k += sign == pattern[k]
        if k == m:
            total += 1
            k = fail[k - 1]
    return total
