import re

def longest_word(sentence: str) -> str:
    return max(re.findall(r"[A-Za-z0-9]+", sentence), key=len, default="")
