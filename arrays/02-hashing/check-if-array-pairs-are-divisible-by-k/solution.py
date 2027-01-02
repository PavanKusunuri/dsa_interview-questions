from collections import Counter

def can_arrange(arr: list[int], k: int) -> bool:
    count = Counter(x % k for x in arr)
    return count[0] % 2 == 0 and all(count[r] == count[k - r] for r in range(1, k))
