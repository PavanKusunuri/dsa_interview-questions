from collections import Counter

def count_characters(words: list[str], chars: str) -> int:
    have = Counter(chars)
    return sum(len(w) for w in words if not Counter(w) - have)
