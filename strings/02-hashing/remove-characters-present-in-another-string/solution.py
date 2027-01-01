def remove_chars(s: str, banned: str) -> str:
    blocked = set(banned)
    return "".join(c for c in s if c not in blocked)
