def count_vowel_substrings(word: str) -> int:
    last = dict.fromkeys("aeiou", -1)
    barrier, total = -1, 0
    for i, c in enumerate(word):
        if c in last:
            last[c] = i
            total += max(0, min(last.values()) - barrier)
        else:
            barrier = i
    return total
