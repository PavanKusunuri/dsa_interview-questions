from itertools import groupby

def count_and_say(n: int) -> str:
    term = "1"
    for _ in range(n - 1):
        term = "".join(f"{len(list(g))}{digit}" for digit, g in groupby(term))
    return term
