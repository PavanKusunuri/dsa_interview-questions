def add_spaces(s: str, spaces: list[int]) -> str:
    cuts = [0] + spaces + [len(s)]
    return " ".join(s[a:b] for a, b in zip(cuts, cuts[1:]))
