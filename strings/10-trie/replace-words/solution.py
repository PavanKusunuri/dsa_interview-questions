def replace_words(dictionary: list[str], sentence: str) -> str:
    roots = set(dictionary)

    def shorten(word: str) -> str:
        return next((word[:i] for i in range(1, len(word)) if word[:i] in roots), word)

    return " ".join(map(shorten, sentence.split()))
