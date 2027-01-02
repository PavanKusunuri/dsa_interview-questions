def is_valid(word: str) -> bool:
    letters = [c.lower() for c in word if c.isalpha()]
    return (len(word) >= 3 and word.isalnum()
            and any(c in "aeiou" for c in letters)
            and any(c not in "aeiou" for c in letters))
