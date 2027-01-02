def max_coins(piles: list[int]) -> int:
    s = sorted(piles, reverse=True)
    return sum(s[1:2 * len(s) // 3:2])
