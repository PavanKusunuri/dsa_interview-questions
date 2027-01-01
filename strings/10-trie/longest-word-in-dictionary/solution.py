def longest_word_buildable(words: list[str]) -> str:
    built, best = {""}, ""
    for word in sorted(words):
        if word[:-1] in built:
            built.add(word)
            if len(word) > len(best):
                best = word
    return best
