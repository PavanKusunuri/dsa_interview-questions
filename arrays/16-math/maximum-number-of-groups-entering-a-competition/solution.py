from math import isqrt

def maximum_groups(grades: list[int]) -> int:
    return (isqrt(8 * len(grades) + 1) - 1) // 2
