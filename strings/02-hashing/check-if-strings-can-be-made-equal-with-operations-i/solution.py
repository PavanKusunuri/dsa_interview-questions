def can_be_equal(s1: str, s2: str) -> bool:
    return all(sorted(s1[p::2]) == sorted(s2[p::2]) for p in (0, 1))
