def minimum_cost_construct(target: str, words: list[str], costs: list[int]) -> int:
    cheapest: dict[str, int] = {}
    for word, cost in zip(words, costs):
        cheapest[word] = min(cost, cheapest.get(word, cost))
    lengths = sorted({len(w) for w in cheapest})
    n, inf = len(target), float("inf")
    dp = [0] + [inf] * n
    for i in range(n):
        if dp[i] == inf:
            continue
        for size in lengths:
            if i + size > n:
                break
            cost = cheapest.get(target[i:i + size])
            if cost is not None and dp[i] + cost < dp[i + size]:
                dp[i + size] = dp[i] + cost
    return -1 if dp[n] == inf else dp[n]
