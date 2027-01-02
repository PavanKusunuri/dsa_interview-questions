def max_possible_score(start: list[int], d: int) -> int:
    s = sorted(start)

    def fits(gap):
        at = s[0]
        for x in s[1:]:
            at = max(at + gap, x)
            if at > x + d:
                return False
        return True

    low, high = 0, (s[-1] + d - s[0]) // (len(s) - 1)
    while low < high:
        mid = (low + high + 1) // 2
        if fits(mid):
            low = mid
        else:
            high = mid - 1
    return low
