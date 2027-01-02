from bisect import bisect_left

def total_score(hp: int, damage: list[int], requirement: list[int]) -> int:
    prefix = [0]
    total = 0
    for i, (d, need) in enumerate(zip(damage, requirement), 1):
        prefix.append(prefix[-1] + d)
        total += i - bisect_left(prefix, prefix[i] + need - hp, 0, i)
    return total
