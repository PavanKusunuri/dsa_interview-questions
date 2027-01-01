def balanced_string_split(s: str) -> int:
    balance = pieces = 0
    for c in s:
        balance += 1 if c == "L" else -1
        pieces += balance == 0
    return pieces
