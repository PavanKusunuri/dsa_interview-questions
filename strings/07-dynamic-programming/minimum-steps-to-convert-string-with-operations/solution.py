from collections import Counter

def min_conversion_operations(word1: str, word2: str) -> int:
    n = len(word1)

    def cost(a: str, b: str) -> int:
        pending: Counter = Counter()
        steps = 0
        for x, y in zip(a, b):
            if x == y:
                continue
            if pending[y, x]:
                pending[y, x] -= 1
            else:
                pending[x, y] += 1
                steps += 1
        return steps

    dp = [0] * (n + 1)
    for i in range(1, n + 1):
        dp[i] = min(dp[j] + min(cost(word1[j:i], word2[j:i]),
                                1 + cost(word1[j:i][::-1], word2[j:i]))
                    for j in range(i))
    return dp[n]
