def count_routes(locations: list[int], start: int, finish: int, fuel: int) -> int:
    MOD = 10**9 + 7
    n = len(locations)
    ways = [[int(i == finish)] * (fuel + 1) for i in range(n)]
    for f in range(1, fuel + 1):
        for i in range(n):
            for j in range(n):
                cost = abs(locations[i] - locations[j])
                if i != j and cost <= f:
                    ways[i][f] = (ways[i][f] + ways[j][f - cost]) % MOD
    return ways[start][fuel]
