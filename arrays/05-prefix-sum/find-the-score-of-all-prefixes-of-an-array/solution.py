def find_prefix_score(nums: list[int]) -> list[int]:
    best = score = 0
    result = []
    for x in nums:
        best = max(best, x)
        score += x + best
        result.append(score)
    return result
