def reverse_each_word(s: str) -> str:
    return " ".join(word[::-1] for word in s.split(" "))
