import re

def freq_alphabets(s: str) -> str:
    return "".join(chr(int(t[:2] if t.endswith("#") else t) + 96)
                   for t in re.findall(r"\d\d#|\d", s))
