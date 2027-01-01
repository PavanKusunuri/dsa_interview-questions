def count_key_changes(s: str) -> int:
    t = s.lower()
    return sum(a != b for a, b in zip(t, t[1:]))
