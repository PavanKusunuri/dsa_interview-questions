def minimum_beautiful_substrings(s: str) -> int:
    n = len(s)
    powers, value = set(), 1
    while value.bit_length() <= n:
        powers.add(format(value, "b"))
        value *= 5
    dp = [0] + [n + 1] * n
    for i in range(1, n + 1):
        for j in range(i):
            if s[j:i] in powers:
                dp[i] = min(dp[i], dp[j] + 1)
    return dp[n] if dp[n] <= n else -1
