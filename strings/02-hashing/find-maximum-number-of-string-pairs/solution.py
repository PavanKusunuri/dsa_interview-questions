def maximum_number_of_string_pairs(words: list[str]) -> int:
    seen, pairs = set(), 0
    for w in words:
        pairs += w[::-1] in seen
        seen.add(w)
    return pairs
