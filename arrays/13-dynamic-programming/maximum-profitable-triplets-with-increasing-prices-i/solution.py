def max_profit(prices, profits):
    best = -1
    for j, (price, profit) in enumerate(zip(prices, profits)):
        left = max((profits[i] for i in range(j) if prices[i] < price), default=None)
        right = max((profits[k] for k in range(j + 1, len(prices)) if prices[k] > price), default=None)
        if left is not None and right is not None:
            best = max(best, left + profit + right)
    return best
