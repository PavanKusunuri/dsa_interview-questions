def sort_vowels(s: str) -> str:
    vowels = iter(sorted(c for c in s if c in "aeiouAEIOU"))
    return "".join(next(vowels) if c in "aeiouAEIOU" else c for c in s)
