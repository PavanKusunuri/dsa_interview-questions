def find_longest_word(s: str, dictionary: list[str]) -> str:
    best = ""
    for word in dictionary:
        if (-len(word), word) < (-len(best), best):
            chars = iter(s)
            if all(c in chars for c in word):
                best = word
    return best
