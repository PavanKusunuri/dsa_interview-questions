def num_pairs_divisible_by60(time: list[int]) -> int:
    seen = [0] * 60
    total = 0
    for t in time:
        total += seen[-t % 60]
        seen[t % 60] += 1
    return total
