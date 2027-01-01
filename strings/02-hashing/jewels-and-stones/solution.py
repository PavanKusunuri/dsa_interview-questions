def num_jewels_in_stones(jewels: str, stones: str) -> int:
    jewel_set = set(jewels)
    return sum(s in jewel_set for s in stones)
