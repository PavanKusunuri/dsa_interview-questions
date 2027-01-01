def min_sort_operations(s: str) -> int:
    if list(s) == sorted(s):
        return 0
    if len(s) == 2:
        return -1
    low, high = min(s), max(s)
    if s[0] == low or s[-1] == high:
        return 1
    return 3 if low not in s[:-1] and high not in s[1:] else 2
