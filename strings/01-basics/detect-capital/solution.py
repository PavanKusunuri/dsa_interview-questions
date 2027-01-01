def detect_capital_use(word: str) -> bool:
    caps = sum(c.isupper() for c in word)
    return caps == len(word) or caps == 0 or (caps == 1 and word[0].isupper())
