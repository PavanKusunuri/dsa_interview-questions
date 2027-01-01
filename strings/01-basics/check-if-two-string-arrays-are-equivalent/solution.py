from itertools import zip_longest

def array_strings_are_equal(word1: list[str], word2: list[str]) -> bool:
    first = (c for word in word1 for c in word)
    second = (c for word in word2 for c in word)
    return all(a == b for a, b in zip_longest(first, second))
