def add_minimum(word: str) -> int:
    groups, previous = 0, "c"
    for c in word:
        groups += c <= previous
        previous = c
    return 3 * groups - len(word)
