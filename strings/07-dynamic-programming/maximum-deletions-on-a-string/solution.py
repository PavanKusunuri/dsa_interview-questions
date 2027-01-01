def delete_string(s: str) -> int:
    n = len(s)
    lcp = [[0] * (n + 1) for _ in range(n + 1)]
    dp = [1] * n
    for i in range(n - 1, -1, -1):
        row, below = lcp[i], lcp[i + 1]
        for j in range(n - 1, i, -1):
            if s[i] == s[j]:
                row[j] = below[j + 1] + 1
        for k in range(1, (n - i) // 2 + 1):
            if row[i + k] >= k:
                dp[i] = max(dp[i], 1 + dp[i + k])
    return dp[0]
