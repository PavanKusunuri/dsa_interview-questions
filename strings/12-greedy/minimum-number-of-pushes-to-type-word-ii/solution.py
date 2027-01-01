from collections import Counter

def minimum_pushes(word: str) -> int:
    freq = sorted(Counter(word).values(), reverse=True)
    return sum(f * (i // 8 + 1) for i, f in enumerate(freq))
