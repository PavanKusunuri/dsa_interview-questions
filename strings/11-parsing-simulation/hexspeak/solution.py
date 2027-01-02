def to_hexspeak(num: str) -> str:
    word = format(int(num), "X").replace("0", "O").replace("1", "I")
    return word if word.isalpha() else "ERROR"
