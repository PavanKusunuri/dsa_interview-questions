def longest_palindrome_two(word1: str, word2: str) -> int:
    s, split = word1 + word2, len(word1)
    n, best = len(s), 0
    dp = [[0] * n for _ in range(n)]
    for i in range(n - 1, -1, -1):
        dp[i][i] = 1
        for j in range(i + 1, n):
            if s[i] == s[j]:
                dp[i][j] = dp[i + 1][j - 1] + 2
                if i < split <= j:
                    best = max(best, dp[i][j])
            else:
                dp[i][j] = max(dp[i + 1][j], dp[i][j - 1])
    return best
