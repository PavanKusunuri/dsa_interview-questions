def discount_prices(sentence: str, discount: int) -> str:
    words = sentence.split(" ")
    for i, w in enumerate(words):
        if w[:1] == "$" and w[1:].isdigit():
            cents = int(w[1:]) * (100 - discount)
            words[i] = f"${cents // 100}.{cents % 100:02d}"
    return " ".join(words)
