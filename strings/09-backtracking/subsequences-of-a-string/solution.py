def subsequences(s: str) -> list[str]:
    result = [""]
    for c in s:
        result += [prefix + c for prefix in result]
    return result[1:]
