from itertools import groupby

def has_special_substring(s: str, k: int) -> bool:
    return any(sum(1 for _ in g) == k for _, g in groupby(s))
