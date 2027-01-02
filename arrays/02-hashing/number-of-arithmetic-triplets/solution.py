def arithmetic_triplets(nums: list[int], diff: int) -> int:
    have = set(nums)
    return sum(x + diff in have and x + 2 * diff in have for x in nums)
