from functools import lru_cache

def strange_printer(s: str) -> int:
    @lru_cache(maxsize=None)
    def solve(i: int, j: int) -> int:
        if i > j:
            return 0
        best = 1 + solve(i + 1, j)
        for k in range(i + 1, j + 1):
            if s[k] == s[i]:
                best = min(best, solve(i, k - 1) + solve(k + 1, j))
        return best

    return solve(0, len(s) - 1)
