def valid_word_abbreviation(word: str, abbr: str) -> bool:
    i = skip = 0
    for c in abbr:
        if c.isdigit():
            if c == "0" and skip == 0:
                return False
            skip = skip * 10 + int(c)
        else:
            i += skip
            skip = 0
            if i >= len(word) or word[i] != c:
                return False
            i += 1
    return i + skip == len(word)
