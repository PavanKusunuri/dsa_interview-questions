def count_complete_day_pairs(hours: list[int]) -> int:
    seen = [0] * 24
    total = 0
    for h in hours:
        total += seen[-h % 24]
        seen[h % 24] += 1
    return total
