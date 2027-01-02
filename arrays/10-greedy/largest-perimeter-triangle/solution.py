def largest_perimeter(nums: list[int]) -> int:
    s = sorted(nums, reverse=True)
    return next((a + b + c for a, b, c in zip(s, s[1:], s[2:]) if b + c > a), 0)
