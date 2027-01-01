from collections import Counter

def balanced_string(s: str) -> int:
    outside, limit = Counter(s), len(s) // 4
    if all(outside[c] <= limit for c in "QWER"):
        return 0
    best, left = len(s), 0
    for right, c in enumerate(s):
        outside[c] -= 1
        while left <= right and all(outside[x] <= limit for x in "QWER"):
            best = min(best, right - left + 1)
            outside[s[left]] += 1
            left += 1
    return best
