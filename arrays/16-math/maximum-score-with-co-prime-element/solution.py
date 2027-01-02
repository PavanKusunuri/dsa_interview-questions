def max_score(nums: list[int], maxVal: int) -> int:
    top = max(maxVal, max(nums))
    freq = [0] * (top + 1)
    for x in nums:
        freq[x] += 1
    mu = [0] * (top + 1)
    mu[1] = 1
    for i in range(1, top + 1):
        if mu[i]:
            for j in range(2 * i, top + 1, i):
                mu[j] -= mu[i]
    shared = [0] * (top + 1)
    for d in range(2, top + 1):
        if mu[d]:
            count = mu[d] * sum(freq[d::d])
            if count:
                for v in range(d, top + 1, d):
                    shared[v] -= count
    changed = max(v - max(1, shared[v]) for v in range(1, maxVal + 1))
    kept = max(x - (shared[x] - (x > 1)) for x in nums)
    return max(changed, kept)
