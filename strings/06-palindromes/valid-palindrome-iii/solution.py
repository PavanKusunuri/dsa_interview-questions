def is_valid_palindrome_k(s: str, k: int) -> bool:
    n = len(s)
    dp = [0] * n
    for i in range(n - 1, -1, -1):
        dp[i] = 1
        diagonal = 0
        for j in range(i + 1, n):
            below = dp[j]
            dp[j] = diagonal + 2 if s[i] == s[j] else max(below, dp[j - 1])
            diagonal = below
    return n - (dp[-1] if n else 0) <= k
