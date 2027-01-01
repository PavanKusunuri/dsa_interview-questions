from collections import Counter

def shortest_completing_word(license_plate: str, words: list[str]) -> str:
    need = Counter(c for c in license_plate.lower() if c.isalpha())
    return min((w for w in words if not need - Counter(w)), key=len)
