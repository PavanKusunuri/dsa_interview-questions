def min_adjacent_swaps(nums: list[int], a: int, b: int) -> int:
    middle = large = total = 0
    for x in nums:
        if x < a:
            total += middle + large
        elif x <= b:
            total += large
            middle += 1
        else:
            large += 1
    return total % (10**9 + 7)
