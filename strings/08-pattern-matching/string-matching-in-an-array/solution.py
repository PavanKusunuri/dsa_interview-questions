def string_matching(words: list[str]) -> list[str]:
    return [a for a in words if any(a != b and a in b for b in words)]
