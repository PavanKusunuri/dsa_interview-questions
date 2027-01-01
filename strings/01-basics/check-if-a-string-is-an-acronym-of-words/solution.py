def is_acronym(words: list[str], s: str) -> bool:
    return "".join(w[0] for w in words) == s
