def buy_choco(prices: list[int], money: int) -> int:
    cost = sum(sorted(prices)[:2])
    return money - cost if cost <= money else money
