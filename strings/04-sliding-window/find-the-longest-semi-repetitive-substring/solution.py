def longest_semi_repetitive_substring(s: str) -> int:
    left = pair = 0
    best = 1
    for i in range(1, len(s)):
        if s[i] == s[i - 1]:
            left, pair = pair, i
        best = max(best, i - left + 1)
    return best
