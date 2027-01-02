from itertools import groupby

def min_length(s: str, numOps: int) -> int:
    runs = [len(list(group)) for _, group in groupby(s)]

    def fits(size):
        if size == 1:
            wrong = sum(int(c) != i % 2 for i, c in enumerate(s))
            return min(wrong, len(s) - wrong) <= numOps
        return sum(r // (size + 1) for r in runs) <= numOps

    low, high = 1, len(s)
    while low < high:
        mid = (low + high) // 2
        if fits(mid):
            high = mid
        else:
            low = mid + 1
    return low
