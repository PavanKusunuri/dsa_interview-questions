def is_subsequence(s: str, t: str) -> bool:
    chars = iter(t)
    return all(c in chars for c in s)
