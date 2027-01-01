from collections import Counter

def sort_vowels_by_frequency(s: str) -> str:
    count = Counter(c for c in s if c in "aeiou")
    order = iter("".join(c * v for c, v in sorted(count.items(), key=lambda item: -item[1])))
    return "".join(next(order) if c in "aeiou" else c for c in s)
