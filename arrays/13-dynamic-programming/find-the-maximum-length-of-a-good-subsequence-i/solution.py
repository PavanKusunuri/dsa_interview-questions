from collections import defaultdict

def maximum_length(nums: list[int], k: int) -> int:
    ending = [defaultdict(int) for _ in range(k + 1)]
    best = [0] * (k + 1)
    for x in nums:
        for j in range(k, -1, -1):
            length = max(ending[j][x], best[j - 1] if j else 0) + 1
            ending[j][x] = length
            best[j] = max(best[j], length)
    return best[k]
