from math import ceil

def find_best_value(arr: list[int], target: int) -> int:
    s = sorted(arr)
    left = target
    for i, x in enumerate(s):
        share = left / (len(s) - i)
        if x >= share:
            return ceil(share - 0.5)
        left -= x
    return s[-1]
