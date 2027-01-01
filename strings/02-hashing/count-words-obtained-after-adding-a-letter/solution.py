def word_count(start_words: list[str], target_words: list[str]) -> int:
    def mask(word: str) -> int:
        bits = 0
        for c in word:
            bits |= 1 << (ord(c) - ord("a"))
        return bits

    starts = {mask(w) for w in start_words}
    total = 0
    for word in target_words:
        m = mask(word)
        total += any(m ^ (1 << (ord(c) - ord("a"))) in starts for c in word)
    return total
