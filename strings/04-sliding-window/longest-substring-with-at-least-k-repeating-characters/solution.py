from collections import Counter

def longest_substring(s: str, k: int) -> int:
    for char, n in Counter(s).items():
        if n < k:
            return max(longest_substring(part, k) for part in s.split(char))
    return len(s)
