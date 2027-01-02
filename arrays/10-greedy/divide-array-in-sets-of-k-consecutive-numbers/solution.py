from collections import Counter

def is_possible_divide(nums: list[int], k: int) -> bool:
    count = Counter(nums)
    for x in sorted(count):
        need = count[x]
        if need:
            for value in range(x, x + k):
                if count[value] < need:
                    return False
                count[value] -= need
    return True
