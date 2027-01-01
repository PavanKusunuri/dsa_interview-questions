def beautiful_partitions(s: str, k: int, min_length: int) -> int:
    mod, n, prime = 10**9 + 7, len(s), set("2357")
    if s[0] not in prime or s[-1] in prime:
        return 0
    legal = [i == 0 or i == n or (s[i - 1] not in prime and s[i] in prime) for i in range(n + 1)]
    dp = [1] + [0] * n
    for _ in range(k):
        new, running = [0] * (n + 1), 0
        for i in range(min_length, n + 1):
            running = (running + dp[i - min_length]) % mod
            if legal[i]:
                new[i] = running
        dp = new
    return dp[n]
