def shortest_word_distance(words: list[str], word1: str, word2: str) -> int:
    best, previous = len(words), None
    for i, word in enumerate(words):
        if word in (word1, word2):
            if previous is not None and (word != words[previous] or word1 == word2):
                best = min(best, i - previous)
            previous = i
    return best
