def palindrome_partition_iii(s: str, k: int) -> int:
    n = len(s)
    cost = [[0] * n for _ in range(n)]
    for i in range(n - 1, -1, -1):
        for j in range(i + 1, n):
            cost[i][j] = cost[i + 1][j - 1] + (s[i] != s[j])
    dp = cost[0][:]
    for parts in range(2, k + 1):
        new = [n] * n
        for end in range(parts - 1, n):
            new[end] = min(dp[start - 1] + cost[start][end] for start in range(parts - 1, end + 1))
        dp = new
    return dp[n - 1]
