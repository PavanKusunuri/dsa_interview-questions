from string import ascii_lowercase

def number_of_special_chars(word: str) -> int:
    seen = set(word)
    return sum(c in seen and c.upper() in seen for c in ascii_lowercase)
