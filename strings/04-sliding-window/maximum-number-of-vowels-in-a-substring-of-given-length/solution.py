def max_vowels(s: str, k: int) -> int:
    count = best = 0
    for i, c in enumerate(s):
        count += c in "aeiou"
        if i >= k:
            count -= s[i - k] in "aeiou"
        best = max(best, count)
    return best
