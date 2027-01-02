def count_arrays(original: list[int], bounds: list[list[int]]) -> int:
    low = max(u - x for x, (u, _) in zip(original, bounds))
    high = min(v - x for x, (_, v) in zip(original, bounds))
    return max(0, high - low + 1)
