def minimum_index(capacity: list[int], itemSize: int) -> int:
    return min(((c, i) for i, c in enumerate(capacity) if c >= itemSize), default=(0, -1))[1]
