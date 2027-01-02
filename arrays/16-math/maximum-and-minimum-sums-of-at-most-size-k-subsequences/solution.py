def min_max_sums(nums: list[int], k: int) -> int:
    MOD = 10**9 + 7
    s = sorted(nums)
    n = len(s)
    row = [1] + [0] * (k - 1)
    total, ways = 0, 1
    for i in range(n):
        total = (total + ways * (s[i] + s[n - 1 - i])) % MOD
        ways = (2 * ways - row[k - 1]) % MOD
        for j in range(min(i + 1, k - 1), 0, -1):
            row[j] = (row[j] + row[j - 1]) % MOD
    return total
