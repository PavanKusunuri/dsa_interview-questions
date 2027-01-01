from collections import Counter

def make_equal(words: list[str]) -> bool:
    return all(v % len(words) == 0 for v in Counter("".join(words)).values())
