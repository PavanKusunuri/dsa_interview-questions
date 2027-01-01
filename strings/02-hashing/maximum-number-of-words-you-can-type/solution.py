def can_be_typed_words(text: str, broken_letters: str) -> int:
    broken = set(broken_letters)
    return sum(not broken & set(word) for word in text.split())
