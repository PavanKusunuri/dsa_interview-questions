def max_score_indices(nums: list[int]) -> list[int]:
    score = sum(nums)
    best, result = score, [0]
    for i, x in enumerate(nums, 1):
        score += 1 if x == 0 else -1
        if score > best:
            best, result = score, [i]
        elif score == best:
            result.append(i)
    return result
