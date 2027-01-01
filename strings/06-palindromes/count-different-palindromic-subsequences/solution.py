from functools import lru_cache

def count_palindromic_subsequences(s: str) -> int:
    letters = sorted(set(s))

    @lru_cache(maxsize=None)
    def count(i: int, j: int) -> int:
        total = 0
        for c in letters:
            left = s.find(c, i, j)
            if left < 0:
                continue
            right = s.rfind(c, i, j)
            total += 1 if left == right else 2 + count(left + 1, right)
        return total % 1_000_000_007

    return count(0, len(s))
