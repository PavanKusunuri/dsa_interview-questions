def partition_string(s: str) -> list[str]:
    seen: set = set()
    result, current = [], ""
    for c in s:
        current += c
        if current not in seen:
            seen.add(current)
            result.append(current)
            current = ""
    return result
