from collections import Counter

def can_reorder_doubled(arr: list[int]) -> bool:
    count = Counter(arr)
    for x in sorted(count, key=abs):
        if count[x] > count[2 * x]:
            return False
        count[2 * x] -= count[x]
    return True
