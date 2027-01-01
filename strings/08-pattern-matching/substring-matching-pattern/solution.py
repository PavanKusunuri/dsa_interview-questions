def has_match(s: str, p: str) -> bool:
    left, right = p.split("*")
    i = s.find(left)
    return i >= 0 and s.find(right, i + len(left)) >= 0
