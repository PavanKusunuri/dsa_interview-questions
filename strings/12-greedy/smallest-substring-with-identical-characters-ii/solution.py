from itertools import groupby

def min_run_length(s: str, num_ops: int) -> int:
    runs = [sum(1 for _ in g) for _, g in groupby(s)]
    mismatch = sum(int(c) != i % 2 for i, c in enumerate(s))

    def possible(length: int) -> bool:
        if length == 1:
            return min(mismatch, len(s) - mismatch) <= num_ops
        return sum(r // (length + 1) for r in runs) <= num_ops

    low, high = 1, len(s)
    while low < high:
        mid = (low + high) // 2
        if possible(mid):
            high = mid
        else:
            low = mid + 1
    return low
