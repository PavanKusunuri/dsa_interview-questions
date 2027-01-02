def special_perm(nums: list[int]) -> int:
    n, MOD = len(nums), 10**9 + 7
    linked = [[j for j in range(n) if j != i and (nums[i] % nums[j] == 0 or nums[j] % nums[i] == 0)] for i in range(n)]
    ways = [[0] * n for _ in range(1 << n)]
    for i in range(n):
        ways[1 << i][i] = 1
    for mask in range(1 << n):
        for last in range(n):
            if ways[mask][last]:
                for j in linked[last]:
                    if not mask >> j & 1:
                        grown = mask | 1 << j
                        ways[grown][j] = (ways[grown][j] + ways[mask][last]) % MOD
    return sum(ways[-1]) % MOD
