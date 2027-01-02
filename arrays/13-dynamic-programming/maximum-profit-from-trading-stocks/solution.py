def maximum_profit(present, future, budget):
    best = [0] * (budget + 1)
    for cost, value in zip(present, future):
        if value > cost:
            for money in range(budget, cost - 1, -1):
                best[money] = max(best[money], best[money - cost] + value - cost)
    return best[budget]
