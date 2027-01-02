from itertools import accumulate, pairwise

def min_time(skill: list[int], mana: list[int]) -> int:
    prefix = [0, *accumulate(skill)]
    start = 0
    for previous, current in pairwise(mana):
        start += max(previous * prefix[i + 1] - current * prefix[i] for i in range(len(skill)))
    return start + mana[-1] * prefix[-1]
