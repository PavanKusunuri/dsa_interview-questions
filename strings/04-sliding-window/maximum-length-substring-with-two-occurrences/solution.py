from collections import Counter

def maximum_length_substring(s: str) -> int:
    count = Counter()
    left = best = 0
    for right, c in enumerate(s):
        count[c] += 1
        while count[c] > 2:
            count[s[left]] -= 1
            left += 1
        best = max(best, right - left + 1)
    return best
