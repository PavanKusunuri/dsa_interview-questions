def vowel_consonant_score(s: str) -> int:
    vowels = sum(c in "aeiou" for c in s)
    consonants = sum(c.isalpha() and c not in "aeiou" for c in s)
    return vowels // consonants if consonants else 0
