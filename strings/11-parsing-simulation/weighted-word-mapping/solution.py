def map_word_weights(words: list[str], weights: list[int]) -> str:
    return "".join(chr(ord("z") - sum(weights[ord(c) - 97] for c in w) % 26) for w in words)
