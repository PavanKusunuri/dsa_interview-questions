from collections import Counter

def max_equal_freq(nums: list[int]) -> int:
    count, groups = Counter(), Counter()
    top = best = 0
    for i, x in enumerate(nums, 1):
        if count[x]:
            groups[count[x]] -= 1
        count[x] += 1
        groups[count[x]] += 1
        top = max(top, count[x])
        if (top == 1
                or top * groups[top] == i - 1
                or (top - 1) * (groups[top - 1] + 1) == i - 1 and groups[top] == 1):
            best = i
    return best
