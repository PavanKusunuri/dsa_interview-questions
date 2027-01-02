from collections import Counter

def three_sum_multi(arr: list[int], target: int) -> int:
    singles, pairs = Counter(), Counter()
    total = 0
    for x in arr:
        total += pairs[target - x]
        for value, count in singles.items():
            pairs[value + x] += count
        singles[x] += 1
    return total % (10**9 + 7)
