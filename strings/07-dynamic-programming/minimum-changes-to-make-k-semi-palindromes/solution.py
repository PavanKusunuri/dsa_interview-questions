def minimum_changes_semi_palindromes(s: str, k: int) -> int:
    n = len(s)

    def cost(i: int, j: int) -> int:
        length = j - i
        best = length
        for d in range(1, length):
            if length % d:
                continue
            changes = 0
            for x in range(length):
                mirror = (length // d - 1 - x // d) * d + x % d
                changes += x < mirror and s[i + x] != s[i + mirror]
            best = min(best, changes)
        return best

    table = {(i, j): cost(i, j) for i in range(n) for j in range(i + 2, n + 1)}
    dp = [0] + [float("inf")] * n
    for _ in range(k):
        dp = [min((dp[i] + table[i, j] for i in range(j - 1)), default=float("inf")) for j in range(n + 1)]
    return dp[n]
