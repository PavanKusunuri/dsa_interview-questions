def count_valid_substrings(s: str) -> int:
    a = ab = abc = -1
    total = 0
    for j, c in enumerate(s):
        if c == "a":
            a = j
        elif c == "b":
            ab = a
        else:
            abc = ab
        total += j - abc
    return total
