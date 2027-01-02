def maximize_greatness(nums: list[int]) -> int:
    s = sorted(nums)
    beaten = 0
    for x in s:
        if x > s[beaten]:
            beaten += 1
    return beaten
