def keypad_sequence(sentence: str) -> str:
    groups = ["ABC", "DEF", "GHI", "JKL", "MNO", "PQRS", "TUV", "WXYZ"]
    table = {c: str(key) * (i + 1) for key, group in enumerate(groups, 2) for i, c in enumerate(group)}
    table[" "] = "0"
    return "".join(table[c] for c in sentence)
