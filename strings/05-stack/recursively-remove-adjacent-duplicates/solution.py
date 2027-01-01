import re

def remove_all_runs(s: str) -> str:
    previous = None
    while previous != s:
        previous, s = s, re.sub(r"(.)\1+", "", s)
    return s
