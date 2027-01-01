from collections import Counter

def find_duplicates(s: str) -> list[str]:
    return [c for c, n in Counter(s).items() if n > 1]
