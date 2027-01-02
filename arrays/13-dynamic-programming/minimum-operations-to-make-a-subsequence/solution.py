from bisect import bisect_left

def min_operations(target: list[int], arr: list[int]) -> int:
    position = {v: i for i, v in enumerate(target)}
    tails = []
    for v in arr:
        if v in position:
            i = bisect_left(tails, position[v])
            tails[i:i + 1] = [position[v]]
    return len(target) - len(tails)
