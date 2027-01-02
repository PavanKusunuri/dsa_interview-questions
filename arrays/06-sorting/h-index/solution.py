def h_index(citations: list[int]) -> int:
    return sum(c > i for i, c in enumerate(sorted(citations, reverse=True)))
