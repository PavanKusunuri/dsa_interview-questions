def sum_distance(nums: list[int], s: str, d: int) -> int:
    final = sorted(x + d if c == "R" else x - d for x, c in zip(nums, s))
    total = prefix = 0
    for i, x in enumerate(final):
        total += x * i - prefix
        prefix += x
    return total % (10**9 + 7)
