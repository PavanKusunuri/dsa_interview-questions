def minimum_money(transactions: list[list[int]]) -> int:
    losses = sum(max(0, cost - back) for cost, back in transactions)
    return losses + max(min(cost, back) for cost, back in transactions)
