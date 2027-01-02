def triangle_type(nums: list[int]) -> str:
    a, b, c = sorted(nums)
    if a + b <= c:
        return "none"
    return ("equilateral", "isosceles", "scalene")[len({a, b, c}) - 1]
