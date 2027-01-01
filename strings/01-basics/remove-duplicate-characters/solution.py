def remove_duplicates(s: str) -> str:
    return "".join(dict.fromkeys(s))
