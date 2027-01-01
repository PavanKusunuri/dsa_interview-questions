def maximum_removals(s: str, p: str, removable: list[int]) -> int:
    def still_subsequence(k: int) -> bool:
        gone = set(removable[:k])
        rest = iter(c for i, c in enumerate(s) if i not in gone)
        return all(c in rest for c in p)

    low, high = 0, len(removable)
    while low < high:
        mid = (low + high + 1) // 2
        if still_subsequence(mid):
            low = mid
        else:
            high = mid - 1
    return low
