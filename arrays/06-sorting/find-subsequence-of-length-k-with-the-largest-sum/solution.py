def max_subsequence(nums: list[int], k: int) -> list[int]:
    chosen = sorted(sorted(range(len(nums)), key=lambda i: -nums[i])[:k])
    return [nums[i] for i in chosen]
