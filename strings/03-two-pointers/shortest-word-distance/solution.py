def shortest_distance(words: list[str], word1: str, word2: str) -> int:
    best, i1, i2 = len(words), None, None
    for i, word in enumerate(words):
        if word == word1:
            i1 = i
        elif word == word2:
            i2 = i
        if i1 is not None and i2 is not None:
            best = min(best, abs(i1 - i2))
    return best
