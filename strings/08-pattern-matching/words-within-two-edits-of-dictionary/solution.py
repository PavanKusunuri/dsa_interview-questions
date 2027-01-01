def two_edit_words(queries: list[str], dictionary: list[str]) -> list[str]:
    return [q for q in queries
            if any(sum(a != b for a, b in zip(q, w)) <= 2 for w in dictionary)]
