def num_of_strings(patterns: list[str], word: str) -> int:
    return sum(p in word for p in patterns)
