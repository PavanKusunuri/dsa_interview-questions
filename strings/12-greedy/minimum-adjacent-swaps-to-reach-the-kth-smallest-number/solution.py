def get_min_swaps(num: str, k: int) -> int:
    target = list(num)
    for _ in range(k):
        i = len(target) - 2
        while target[i] >= target[i + 1]:
            i -= 1
        j = len(target) - 1
        while target[j] <= target[i]:
            j -= 1
        target[i], target[j] = target[j], target[i]
        target[i + 1:] = target[i + 1:][::-1]
    current, swaps = list(num), 0
    for i, wanted in enumerate(target):
        j = current.index(wanted, i)
        swaps += j - i
        current.insert(i, current.pop(j))
    return swaps
