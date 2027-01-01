from collections import Counter

def take_characters(s: str, k: int) -> int:
    outside = Counter(s)
    if any(outside[c] < k for c in "abc"):
        return -1
    left = best = 0
    for right, c in enumerate(s):
        outside[c] -= 1
        while outside[c] < k:
            outside[s[left]] += 1
            left += 1
        best = max(best, right - left + 1)
    return len(s) - best
