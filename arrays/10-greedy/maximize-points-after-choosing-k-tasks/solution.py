def max_points(technique1: list[int], technique2: list[int], k: int) -> int:
    gains = sorted((a - b for a, b in zip(technique1, technique2)), reverse=True)
    return sum(technique2) + sum(gains[:k]) + sum(g for g in gains[k:] if g > 0)
