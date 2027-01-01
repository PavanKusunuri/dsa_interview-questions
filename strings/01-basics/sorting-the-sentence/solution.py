def sort_sentence(s: str) -> str:
    words = s.split()
    result = [""] * len(words)
    for word in words:
        result[int(word[-1]) - 1] = word[:-1]
    return " ".join(result)
