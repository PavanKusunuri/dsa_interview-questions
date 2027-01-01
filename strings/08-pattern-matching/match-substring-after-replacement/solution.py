def match_replacement(s: str, sub: str, mappings: list[list[str]]) -> bool:
    allowed = {(old, new) for old, new in mappings}
    m = len(sub)
    return any(all(a == b or (b, a) in allowed for a, b in zip(s[i:i + m], sub))
               for i in range(len(s) - m + 1))
