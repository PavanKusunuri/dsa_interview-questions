def can_convert(str1: str, str2: str) -> bool:
    if str1 == str2:
        return True
    mapping: dict[str, str] = {}
    for a, b in zip(str1, str2):
        if mapping.setdefault(a, b) != b:
            return False
    return len(set(str2)) < 26
