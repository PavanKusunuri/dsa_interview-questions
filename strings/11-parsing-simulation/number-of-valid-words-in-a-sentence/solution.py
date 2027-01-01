import re

def count_valid_words(sentence: str) -> int:
    pattern = re.compile(r"([a-z]+(-[a-z]+)?)?[!.,]?")
    return sum(bool(pattern.fullmatch(token)) for token in sentence.split())
