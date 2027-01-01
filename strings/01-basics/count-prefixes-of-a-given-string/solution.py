def count_prefixes(words: list[str], s: str) -> int:
    return sum(s.startswith(w) for w in words)
