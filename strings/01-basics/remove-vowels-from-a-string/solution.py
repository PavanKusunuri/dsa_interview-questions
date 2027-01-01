def remove_vowels(s: str) -> str:
    return "".join(c for c in s if c not in "aeiou")
