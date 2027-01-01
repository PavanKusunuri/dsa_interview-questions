from collections import Counter

def beautiful_substrings(s: str, k: int) -> int:
    half = 1
    while half * half % k:
        half += 1
    period = 2 * half
    seen = Counter({(0, 0): 1})
    balance = total = 0
    for i, c in enumerate(s, 1):
        balance += 1 if c in "aeiou" else -1
        key = (balance, i % period)
        total += seen[key]
        seen[key] += 1
    return total
