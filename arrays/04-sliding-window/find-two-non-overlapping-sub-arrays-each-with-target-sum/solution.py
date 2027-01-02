from math import inf

def min_sum_of_lengths(arr: list[int], target: int) -> int:
    shortest = [inf] * (len(arr) + 1)
    best = inf
    left = total = 0
    for right, x in enumerate(arr):
        total += x
        while total > target:
            total -= arr[left]
            left += 1
        length = inf
        if total == target:
            length = right - left + 1
            best = min(best, length + shortest[left])
        shortest[right + 1] = min(shortest[right], length)
    return best if best < inf else -1
