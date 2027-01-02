from itertools import accumulate

def number_of_arrays(differences: list[int], lower: int, upper: int) -> int:
    walk = list(accumulate(differences, initial=0))
    return max(0, upper - lower - (max(walk) - min(walk)) + 1)
