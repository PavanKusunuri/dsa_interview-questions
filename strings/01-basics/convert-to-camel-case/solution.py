import re

def to_camel_case(s: str) -> str:
    words = [w.lower() for w in re.split(r"[-_\s]+", s) if w]
    return "".join(w if i == 0 else w[0].upper() + w[1:] for i, w in enumerate(words))
