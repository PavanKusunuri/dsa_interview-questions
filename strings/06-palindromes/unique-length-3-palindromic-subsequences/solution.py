def count_palindromic_subsequence(s: str) -> int:
    return sum(len(set(s[s.index(c) + 1:s.rindex(c)])) for c in set(s))
