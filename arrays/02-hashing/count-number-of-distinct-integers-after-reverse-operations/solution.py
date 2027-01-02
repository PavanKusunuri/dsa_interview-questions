def count_distinct_integers(nums: list[int]) -> int:
    return len(set(nums) | {int(str(x)[::-1]) for x in nums})
