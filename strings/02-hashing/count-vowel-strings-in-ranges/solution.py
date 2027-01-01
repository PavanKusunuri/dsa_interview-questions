from itertools import accumulate

def vowel_strings_in_ranges(words: list[str], queries: list[list[int]]) -> list[int]:
    prefix = [0, *accumulate(w[0] in "aeiou" and w[-1] in "aeiou" for w in words)]
    return [prefix[r + 1] - prefix[l] for l, r in queries]
