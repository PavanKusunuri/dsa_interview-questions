def find_score(nums: list[int]) -> int:
    marked = [False] * (len(nums) + 1)
    score = 0
    for x, i in sorted((x, i) for i, x in enumerate(nums)):
        if not marked[i]:
            score += x
            marked[i + 1] = True
            if i:
                marked[i - 1] = True
    return score
