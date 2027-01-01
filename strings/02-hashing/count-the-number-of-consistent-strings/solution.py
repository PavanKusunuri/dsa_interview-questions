def count_consistent_strings(allowed: str, words: list[str]) -> int:
    ok = set(allowed)
    return sum(set(w) <= ok for w in words)
