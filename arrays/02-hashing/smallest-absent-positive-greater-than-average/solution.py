def smallest_absent(nums: list[int]) -> int:
    present = set(nums)
    x = max(1, sum(nums) // len(nums) + 1)
    while x in present:
        x += 1
    return x
