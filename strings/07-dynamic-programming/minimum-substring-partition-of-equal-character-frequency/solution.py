def minimum_substrings_in_partition(s: str) -> int:
    n = len(s)
    dp = [0] + [n] * n
    for i in range(1, n + 1):
        count: dict[str, int] = {}
        high = 0
        for j in range(i - 1, -1, -1):
            c = s[j]
            count[c] = count.get(c, 0) + 1
            high = max(high, count[c])
            if high * len(count) == i - j:
                dp[i] = min(dp[i], dp[j] + 1)
    return dp[n]
