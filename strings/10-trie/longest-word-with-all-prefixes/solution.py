def longest_word_with_prefixes(words: list[str]) -> str:
    good = {""}
    best = ""
    for word in sorted(words, key=lambda w: (len(w), w)):
        if word[:-1] in good:
            good.add(word)
            if len(word) > len(best):
                best = word
    return best
