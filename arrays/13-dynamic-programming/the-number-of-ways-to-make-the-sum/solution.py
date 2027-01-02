def number_of_ways(n):
    MOD = 10**9 + 7
    ways = [1] + [0] * n
    for coin in (1, 2, 6):
        for s in range(coin, n + 1):
            ways[s] = (ways[s] + ways[s - coin]) % MOD
    return sum(ways[n - 4 * fours] for fours in range(3) if n >= 4 * fours) % MOD
