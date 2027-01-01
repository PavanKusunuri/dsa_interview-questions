def minimum_pushes_distinct(word: str) -> int:
    return sum(i // 8 + 1 for i in range(len(word)))
