from math import isqrt

def solve(nums, queries):
    MOD = 10**9 + 7
    n = len(nums)
    limit = isqrt(n) + 1
    tables = [None] * limit
    for step in range(1, limit):
        table = nums[:]
        for i in range(n - step - 1, -1, -1):
            table[i] += table[i + step]
        tables[step] = table
    return [(tables[y][x] if y < limit else sum(nums[x::y])) % MOD for x, y in queries]
