from collections import Counter

def maximum_length(nums: list[int]) -> int:
    count = Counter(nums)
    ones = count[1]
    best = max(1, ones - 1 + ones % 2)
    for base in count:
        if base == 1:
            continue
        x, length = base, 0
        while count[x] >= 2:
            length += 2
            x *= x
        best = max(best, length + 1 if count[x] else length - 1)
    return best
