def most_words_found(sentences: list[str]) -> int:
    return max(s.count(" ") for s in sentences) + 1
