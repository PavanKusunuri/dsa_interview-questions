def majority_element(nums: list[int]) -> list[int]:
    first = second = None
    a = b = 0
    for x in nums:
        if x == first:
            a += 1
        elif x == second:
            b += 1
        elif a == 0:
            first, a = x, 1
        elif b == 0:
            second, b = x, 1
        else:
            a, b = a - 1, b - 1
    return [v for v in (first, second) if v is not None and nums.count(v) > len(nums) // 3]
