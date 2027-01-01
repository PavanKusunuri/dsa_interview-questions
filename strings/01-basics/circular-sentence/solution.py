def is_circular_sentence(sentence: str) -> bool:
    words = sentence.split()
    return all(words[i - 1][-1] == w[0] for i, w in enumerate(words))
