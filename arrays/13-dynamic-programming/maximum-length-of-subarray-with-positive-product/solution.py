def get_max_len(nums: list[int]) -> int:
    positive = negative = best = 0
    for x in nums:
        if x == 0:
            positive = negative = 0
        elif x > 0:
            positive, negative = positive + 1, negative + 1 if negative else 0
        else:
            positive, negative = negative + 1 if negative else 0, positive + 1
        best = max(best, positive)
    return best
