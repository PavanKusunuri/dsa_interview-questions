def beautiful_substrings_small(s: str, k: int) -> int:
    total = 0
    for i in range(len(s)):
        vowels = consonants = 0
        for c in s[i:]:
            if c in "aeiou":
                vowels += 1
            else:
                consonants += 1
            total += vowels == consonants and vowels * consonants % k == 0
    return total
