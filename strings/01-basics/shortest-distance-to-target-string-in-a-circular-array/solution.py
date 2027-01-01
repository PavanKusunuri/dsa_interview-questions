def closest_target(words: list[str], target: str, start_index: int) -> int:
    n = len(words)
    return min((min(abs(i - start_index), n - abs(i - start_index))
                for i, w in enumerate(words) if w == target), default=-1)
