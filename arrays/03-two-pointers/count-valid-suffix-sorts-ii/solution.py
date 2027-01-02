from collections import Counter

def count_suffix(nums: list[int], target: list[int]) -> list[int]:
    n, m = len(nums), len(target)
    joined = [*nums, 0, *target]
    z = [0] * len(joined)
    left = right = 0
    for i in range(1, len(joined)):
        length = min(right - i, z[i - left]) if i < right else 0
        while i + length < len(joined) and joined[length] == joined[i + length]:
            length += 1
        z[i] = length
        if i + length > right:
            left, right = i, i + length
    difference = Counter()
    wrong = 0

    def change(value, step):
        nonlocal wrong
        wrong -= difference[value] != 0
        difference[value] += step
        wrong += difference[value] != 0

    for x in nums:
        change(x, -1)
    result = []
    run = 0
    for e, x in enumerate(target):
        change(x, 1)
        if e and target[e - 1] < x:
            run = e
        k = e - n + 1
        if k < 0:
            continue
        if k:
            change(target[k - 1], -1)
        if wrong:
            result.append(0)
        else:
            same = min(z[n + 1 + k], n - 1)
            result.append(max(0, same - max(0, run - k) + 1))
    return result
