def merge_close_characters_large(s: str, k: int) -> str:
    result: list[str] = []
    last: dict[str, int] = {}
    for c in s:
        if c in last and len(result) - last[c] <= k:
            continue
        last[c] = len(result)
        result.append(c)
    return "".join(result)
