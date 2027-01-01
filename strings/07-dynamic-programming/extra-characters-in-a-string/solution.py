def min_extra_char(s: str, dictionary: list[str]) -> int:
    words = set(dictionary)
    dp = [0] * (len(s) + 1)
    for i in range(1, len(s) + 1):
        dp[i] = dp[i - 1] + 1
        for j in range(i):
            if s[j:i] in words:
                dp[i] = min(dp[i], dp[j])
    return dp[-1]
