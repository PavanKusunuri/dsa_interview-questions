def minimum_white_tiles(floor: str, num_carpets: int, carpet_len: int) -> int:
    n = len(floor)
    dp = [0] * (n + 1)
    for i in range(1, n + 1):
        dp[i] = dp[i - 1] + (floor[i - 1] == "1")
    for _ in range(num_carpets):
        new = [0] * (n + 1)
        for i in range(1, n + 1):
            new[i] = min(new[i - 1] + (floor[i - 1] == "1"), dp[max(0, i - carpet_len)])
        dp = new
    return dp[n]
