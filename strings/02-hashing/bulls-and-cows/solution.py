from collections import Counter

def get_hint(secret: str, guess: str) -> str:
    bulls = sum(a == b for a, b in zip(secret, guess))
    matches = sum((Counter(secret) & Counter(guess)).values())
    return f"{bulls}A{matches - bulls}B"
