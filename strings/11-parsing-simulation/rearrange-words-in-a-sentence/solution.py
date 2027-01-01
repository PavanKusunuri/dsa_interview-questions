def arrange_words(text: str) -> str:
    return " ".join(sorted(text.lower().split(), key=len)).capitalize()
