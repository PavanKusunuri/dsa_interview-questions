def longest_subsequence(arr: list[int], difference: int) -> int:
    best = {}
    for x in arr:
        best[x] = best.get(x - difference, 0) + 1
    return max(best.values())
