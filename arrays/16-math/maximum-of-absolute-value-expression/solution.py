from itertools import product

def max_abs_val_expr(arr1: list[int], arr2: list[int]) -> int:
    best = 0
    for p, q in product((1, -1), repeat=2):
        values = [p * a + q * b + i for i, (a, b) in enumerate(zip(arr1, arr2))]
        best = max(best, max(values) - min(values))
    return best
