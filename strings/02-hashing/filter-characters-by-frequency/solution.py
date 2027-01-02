from collections import Counter

def filter_characters(s: str, k: int) -> str:
    count = Counter(s)
    return "".join(c for c in s if count[c] < k)
