def largest_perimeter(nums: list[int]) -> int:
    total, best = 0, -1
    for x in sorted(nums):
        if total > x:
            best = total + x
        total += x
    return best
