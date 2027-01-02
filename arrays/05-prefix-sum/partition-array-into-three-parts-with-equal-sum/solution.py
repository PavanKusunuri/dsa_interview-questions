def can_three_parts_equal_sum(arr: list[int]) -> bool:
    total = sum(arr)
    if total % 3:
        return False
    running = parts = 0
    for x in arr:
        running += x
        if running == total // 3:
            running, parts = 0, parts + 1
    return parts >= 3
