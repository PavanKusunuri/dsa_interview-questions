from collections import Counter

def is_possible(nums: list[int]) -> bool:
    left = Counter(nums)
    ending = Counter()
    for x in nums:
        if not left[x]:
            continue
        left[x] -= 1
        if ending[x - 1]:
            ending[x - 1] -= 1
            ending[x] += 1
        elif left[x + 1] and left[x + 2]:
            left[x + 1] -= 1
            left[x + 2] -= 1
            ending[x + 2] += 1
        else:
            return False
    return True
