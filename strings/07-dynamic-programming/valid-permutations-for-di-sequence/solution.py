def num_perms_di_sequence(s: str) -> int:
    mod = 10**9 + 7
    dp = [1]
    for i, c in enumerate(s, 1):
        new, total = [0] * (i + 1), 0
        if c == "I":
            for j in range(1, i + 1):
                total = (total + dp[j - 1]) % mod
                new[j] = total
        else:
            for j in range(i - 1, -1, -1):
                total = (total + dp[j]) % mod
                new[j] = total
        dp = new
    return sum(dp) % mod
