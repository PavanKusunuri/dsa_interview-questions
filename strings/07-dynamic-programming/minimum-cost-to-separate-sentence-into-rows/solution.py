def minimum_cost(sentence: str, k: int) -> int:
    lengths = [len(w) for w in sentence.split()]
    n = len(lengths)
    best = [0] * (n + 1)
    for i in range(n - 1, -1, -1):
        width = -1
        best[i] = float("inf")
        for j in range(i, n):
            width += lengths[j] + 1
            if width > k:
                break
            best[i] = min(best[i], 0 if j == n - 1 else (k - width) ** 2 + best[j + 1])
    return best[0]
