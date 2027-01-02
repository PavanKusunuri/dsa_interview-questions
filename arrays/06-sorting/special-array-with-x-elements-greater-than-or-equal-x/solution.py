def special_array(nums: list[int]) -> int:
    s = sorted(nums, reverse=True)
    for x in range(1, len(s) + 1):
        if s[x - 1] >= x and (x == len(s) or s[x] < x):
            return x
    return -1
