def longest_mountain(arr: list[int]) -> int:
    best = up = down = 0
    for a, b in zip(arr, arr[1:]):
        if down and b > a or a == b:
            up = down = 0
        up += b > a
        down += b < a
        if up and down:
            best = max(best, up + down + 1)
    return best
