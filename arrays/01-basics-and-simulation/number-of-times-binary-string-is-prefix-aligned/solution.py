from itertools import accumulate

def num_times_all_blue(flips: list[int]) -> int:
    return sum(top == i for i, top in enumerate(accumulate(flips, max), 1))
