from itertools import pairwise

def find_array(pref: list[int]) -> list[int]:
    return pref[:1] + [a ^ b for a, b in pairwise(pref)]
