from collections import Counter
from math import gcd

def has_groups_size_x(deck: list[int]) -> bool:
    return gcd(*Counter(deck).values()) > 1
