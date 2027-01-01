def count_divisible_by_last_digit(s: str) -> int:
    dp = [[0] * d for d in range(10)]
    total = 0
    for c in s:
        x = int(c)
        for d in range(1, 10):
            new = [0] * d
            new[x % d] = 1
            for r, count in enumerate(dp[d]):
                new[(r * 10 + x) % d] += count
            dp[d] = new
        if x:
            total += dp[x][0]
    return total
