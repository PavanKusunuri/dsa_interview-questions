def minimum_levels(possible: list[int]) -> int:
    total = 2 * sum(possible) - len(possible)
    score = 0
    for i, x in enumerate(possible[:-1]):
        score += 1 if x else -1
        if score > total - score:
            return i + 1
    return -1
