from bisect import bisect_right

def k_increasing(arr: list[int], k: int) -> int:
    changes = 0
    for start in range(k):
        chain = arr[start::k]
        tails = []
        for x in chain:
            i = bisect_right(tails, x)
            tails[i:i + 1] = [x]
        changes += len(chain) - len(tails)
    return changes
