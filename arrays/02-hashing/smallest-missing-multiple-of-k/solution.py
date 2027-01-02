def missing_multiple(nums: list[int], k: int) -> int:
    present = set(nums)
    x = k
    while x in present:
        x += k
    return x
