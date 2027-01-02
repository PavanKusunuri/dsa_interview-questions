def max_total_reward(rewardValues: list[int]) -> int:
    reachable = 1
    for v in sorted(set(rewardValues)):
        reachable |= (reachable & ((1 << v) - 1)) << v
    return reachable.bit_length() - 1
