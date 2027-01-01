def count_of_substrings(word: str, k: int) -> int:
    def at_least(consonants_needed: int) -> int:
        count = dict.fromkeys("aeiou", 0)
        present = consonants = left = total = 0
        for c in word:
            if c in count:
                present += count[c] == 0
                count[c] += 1
            else:
                consonants += 1
            while present == 5 and consonants >= consonants_needed:
                out = word[left]
                if out in count:
                    count[out] -= 1
                    present -= count[out] == 0
                else:
                    consonants -= 1
                left += 1
            total += left
        return total

    return at_least(k) - at_least(k + 1)
