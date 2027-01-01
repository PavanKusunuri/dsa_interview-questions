def word_wrap_cost(words: list[str], k: int) -> int:
    n = len(words)
    cost = [0] * (n + 1)
    for i in range(n - 1, -1, -1):
        length, best = -1, float("inf")
        for j in range(i, n):
            length += len(words[j]) + 1
            if length > k:
                break
            penalty = 0 if j == n - 1 else (k - length) ** 2 + cost[j + 1]
            best = min(best, penalty)
        cost[i] = best
    return cost[0]
