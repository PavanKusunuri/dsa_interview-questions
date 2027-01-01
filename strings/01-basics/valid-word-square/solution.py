def valid_word_square(words: list[str]) -> bool:
    return all(c < len(words) and r < len(words[c]) and words[c][r] == ch
               for r, word in enumerate(words) for c, ch in enumerate(word))
