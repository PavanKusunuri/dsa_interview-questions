def merge_close_characters(s: str, k: int) -> str:
    result: list[str] = []
    for c in s:
        if c not in result[-k:]:
            result.append(c)
    return "".join(result)
