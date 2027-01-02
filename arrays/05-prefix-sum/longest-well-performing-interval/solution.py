def longest_w_p_i(hours: list[int]) -> int:
    first = {}
    score = best = 0
    for i, h in enumerate(hours):
        score += 1 if h > 8 else -1
        first.setdefault(score, i)
        if score > 0:
            best = i + 1
        elif score - 1 in first:
            best = max(best, i - first[score - 1])
    return best
