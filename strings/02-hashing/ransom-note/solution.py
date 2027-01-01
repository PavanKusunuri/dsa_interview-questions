from collections import Counter

def can_construct(ransom_note: str, magazine: str) -> bool:
    return not Counter(ransom_note) - Counter(magazine)
