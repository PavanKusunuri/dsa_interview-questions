def max_product(words: list[str]) -> int:
    masks: list[tuple[int, int]] = []
    best = 0
    for word in words:
        mask = 0
        for c in word:
            mask |= 1 << (ord(c) - ord("a"))
        for other, length in masks:
            if not mask & other:
                best = max(best, len(word) * length)
        masks.append((mask, len(word)))
    return best
