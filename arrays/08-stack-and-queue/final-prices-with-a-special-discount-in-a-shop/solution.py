def final_prices(prices: list[int]) -> list[int]:
    result, stack = prices[:], []
    for i, p in enumerate(prices):
        while stack and prices[stack[-1]] >= p:
            result[stack.pop()] -= p
        stack.append(i)
    return result
