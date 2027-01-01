from collections import Counter

def substrings_with_frequency(s: str, k: int) -> int:
    count = Counter()
    left = total = 0
    for c in s:
        count[c] += 1
        while count[c] == k:
            count[s[left]] -= 1
            left += 1
        total += left
    return total
