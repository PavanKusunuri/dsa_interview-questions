def max_total_reward(rewardValues: list[int]) -> int:
    reachable = 1
    for v in sorted(set(rewardValues)):
        below = reachable & ((1 << v) - 1)
        reachable |= below << v
    return reachable.bit_length() - 1
