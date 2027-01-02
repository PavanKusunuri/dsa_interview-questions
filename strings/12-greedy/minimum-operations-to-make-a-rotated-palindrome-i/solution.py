def min_operations(s: str) -> int:
    n = len(s)
    codes = [ord(c) - 97 for c in s] * 2
    best = float("inf")
    for r in range(n):
        if r >= best:
            break
        cost = r
        for i in range(n // 2):
            d = (codes[r + i] - codes[r + n - 1 - i]) % 26
            cost += min(d, 26 - d)
        best = min(best, cost)
    return best
