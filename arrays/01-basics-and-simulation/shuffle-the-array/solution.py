def shuffle(nums: list[int], n: int) -> list[int]:
    return [v for pair in zip(nums[:n], nums[n:]) for v in pair]
