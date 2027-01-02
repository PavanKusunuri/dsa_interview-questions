def longest_repeating_substring(s: str) -> int:
    def repeats(size: int) -> bool:
        seen = set()
        for i in range(len(s) - size + 1):
            part = s[i:i + size]
            if part in seen:
                return True
            seen.add(part)
        return False

    low, high = 0, len(s) - 1
    while low < high:
        mid = (low + high + 1) // 2
        if repeats(mid):
            low = mid
        else:
            high = mid - 1
    return low
