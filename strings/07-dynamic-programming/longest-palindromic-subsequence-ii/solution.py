from functools import lru_cache

def longest_palindrome_subseq_ii(s: str) -> int:
    @lru_cache(None)
    def best(i: int, j: int, outer: str) -> int:
        if i >= j:
            return 0
        if s[i] == s[j] and s[i] != outer:
            return 2 + best(i + 1, j - 1, s[i])
        return max(best(i + 1, j, outer), best(i, j - 1, outer))

    return best(0, len(s) - 1, "")
