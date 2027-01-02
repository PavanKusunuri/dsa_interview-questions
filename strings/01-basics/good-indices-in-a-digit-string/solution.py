def good_indices(s: str) -> list[int]:
    return [i for i in range(len(s)) if s.endswith(str(i), 0, i + 1)]
