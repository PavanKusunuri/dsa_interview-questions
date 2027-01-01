from collections import Counter

def first_uniq_char(s: str) -> int:
    count = Counter(s)
    return next((i for i, c in enumerate(s) if count[c] == 1), -1)
