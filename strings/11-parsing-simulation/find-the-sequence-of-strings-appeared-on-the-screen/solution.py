def string_sequence(target: str) -> list[str]:
    result, typed = [], ""
    for c in target:
        for code in range(ord("a"), ord(c) + 1):
            result.append(typed + chr(code))
        typed += c
    return result
