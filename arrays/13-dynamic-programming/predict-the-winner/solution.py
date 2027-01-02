def predict_the_winner(nums: list[int]) -> bool:
    best = nums[:]
    for length in range(1, len(nums)):
        for i in range(len(nums) - length):
            best[i] = max(nums[i] - best[i + 1], nums[i + length] - best[i])
    return best[0] >= 0
