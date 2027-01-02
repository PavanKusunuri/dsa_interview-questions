def max_score_sightseeing_pair(values: list[int]) -> int:
    best, left = 0, values[0]
    for j in range(1, len(values)):
        best = max(best, left + values[j] - j)
        left = max(left, values[j] + j)
    return best
