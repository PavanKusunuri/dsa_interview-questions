from collections import Counter

def max_frequency_score(nums, k):
    MOD = 10**9 + 7
    count = Counter()
    score = best = 0

    def change(x, step):
        nonlocal score
        if count[x]:
            score -= pow(x, count[x], MOD)
        count[x] += step
        if count[x]:
            score += pow(x, count[x], MOD)
        score %= MOD

    for i, x in enumerate(nums):
        change(x, 1)
        if i >= k:
            change(nums[i - k], -1)
        if i >= k - 1:
            best = max(best, score)
    return best
