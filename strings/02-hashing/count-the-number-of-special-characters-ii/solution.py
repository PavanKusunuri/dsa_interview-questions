from string import ascii_lowercase

def number_of_special_chars_ordered(word: str) -> int:
    last = {c: i for i, c in enumerate(word)}
    first: dict[str, int] = {}
    for i, c in enumerate(word):
        first.setdefault(c, i)
    return sum(c in last and c.upper() in first and last[c] < first[c.upper()] for c in ascii_lowercase)
