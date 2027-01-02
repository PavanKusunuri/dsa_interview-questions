def max_score(card_points: list[int], k: int) -> int:
    total = best = sum(card_points[:k])
    for i in range(1, k + 1):
        total += card_points[-i] - card_points[k - i]
        best = max(best, total)
    return best
