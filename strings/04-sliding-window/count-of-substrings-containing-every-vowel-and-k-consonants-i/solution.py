def count_of_substrings_small(word: str, k: int) -> int:
    total = 0
    for i in range(len(word)):
        vowels, consonants = set(), 0
        for c in word[i:]:
            if c in "aeiou":
                vowels.add(c)
            else:
                consonants += 1
                if consonants > k:
                    break
            total += consonants == k and len(vowels) == 5
    return total
