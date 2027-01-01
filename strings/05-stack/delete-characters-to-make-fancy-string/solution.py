def make_fancy_string(s: str) -> str:
    result: list[str] = []
    for c in s:
        if result[-2:] != [c, c]:
            result.append(c)
    return "".join(result)
