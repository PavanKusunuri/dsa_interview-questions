def best_rotation(nums: list[int]) -> int:
    n = len(nums)
    change = [0] * n
    for i, x in enumerate(nums):
        change[(i - x + 1) % n] -= 1
    score = best = at = 0
    for k in range(1, n):
        score += change[k] + 1
        if score > best:
            best, at = score, k
    return at
