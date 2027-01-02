from bisect import bisect_left

def successful_pairs(spells: list[int], potions: list[int], success: int) -> list[int]:
    potions = sorted(potions)
    return [len(potions) - bisect_left(potions, (success + s - 1) // s) for s in spells]
