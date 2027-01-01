def split_words_by_separator(words: list[str], separator: str) -> list[str]:
    return [piece for w in words for piece in w.split(separator) if piece]
