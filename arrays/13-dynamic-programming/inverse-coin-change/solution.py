def find_coins(numWays: list[int]) -> list[int]:
    ways = [1] + [0] * len(numWays)
    coins = []
    for amount, wanted in enumerate(numWays, 1):
        if wanted - ways[amount] == 1:
            coins.append(amount)
            for i in range(amount, len(ways)):
                ways[i] += ways[i - amount]
        if ways[amount] != wanted:
            return []
    return coins
