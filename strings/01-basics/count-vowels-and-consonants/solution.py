def count_vowels_consonants(s: str) -> list[int]:
    vowels = consonants = 0
    for c in s.lower():
        if "a" <= c <= "z":
            if c in "aeiou":
                vowels += 1
            else:
                consonants += 1
    return [vowels, consonants]
