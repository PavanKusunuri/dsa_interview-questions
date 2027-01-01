def possible_string_count(word: str) -> int:
    return 1 + sum(a == b for a, b in zip(word, word[1:]))
