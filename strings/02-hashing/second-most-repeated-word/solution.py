from collections import Counter

def second_most_repeated(words: list[str]) -> str:
    return Counter(words).most_common(2)[1][0]
