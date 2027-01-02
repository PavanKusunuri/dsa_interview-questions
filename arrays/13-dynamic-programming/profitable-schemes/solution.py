def profitable_schemes(n: int, min_profit: int, group: list[int], profit: list[int]) -> int:
    MOD = 10**9 + 7
    ways = [[0] * (min_profit + 1) for _ in range(n + 1)]
    ways[0][0] = 1
    for size, gain in zip(group, profit):
        for people in range(n - size, -1, -1):
            for earned in range(min_profit, -1, -1):
                target = min(min_profit, earned + gain)
                ways[people + size][target] = (ways[people + size][target] + ways[people][earned]) % MOD
    return sum(row[min_profit] for row in ways) % MOD
