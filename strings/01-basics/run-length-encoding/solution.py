from itertools import groupby

def encode(s: str) -> str:
    return "".join(f"{len(list(run))}{char}" for char, run in groupby(s))

def decode(s: str) -> str:
    result, count = [], 0
    for c in s:
        if c.isdigit():
            count = count * 10 + int(c)
        else:
            result.append(c * count)
            count = 0
    return "".join(result)
