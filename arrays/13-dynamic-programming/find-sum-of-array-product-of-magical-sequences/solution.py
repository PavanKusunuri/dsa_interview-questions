from functools import cache
from math import comb

def magical_sum(m: int, k: int, nums: list[int]) -> int:
    MOD = 10**9 + 7
    powers = [[pow(x, t, MOD) for t in range(m + 1)] for x in nums]

    @cache
    def ways(i, left, carry, need):
        if left == 0:
            return int(bin(carry).count("1") == need)
        if i == len(nums):
            return 0
        total = 0
        for t in range(left + 1):
            value = carry + t
            rest = need - (value & 1)
            if rest >= 0:
                total += comb(left, t) * powers[i][t] * ways(i + 1, left - t, value >> 1, rest)
        return total % MOD

    return ways(0, m, 0, k)
