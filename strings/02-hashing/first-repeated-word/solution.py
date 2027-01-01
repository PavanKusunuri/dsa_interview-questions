def first_repeated_word(sentence: str) -> str:
    seen = set()
    for word in sentence.split():
        if word in seen:
            return word
        seen.add(word)
    return ""
