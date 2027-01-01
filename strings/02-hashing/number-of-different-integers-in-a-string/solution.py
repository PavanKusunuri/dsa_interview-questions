import re

def num_different_integers(word: str) -> int:
    return len({x.lstrip("0") for x in re.findall(r"\d+", word)})
