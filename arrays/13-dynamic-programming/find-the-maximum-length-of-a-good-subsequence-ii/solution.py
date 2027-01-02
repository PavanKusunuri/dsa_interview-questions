def maximum_length(nums: list[int], k: int) -> int:
    ending = {}
    best = [0] * (k + 1)
    for x in nums:
        row = ending.setdefault(x, [0] * (k + 1))
        for j in range(k, 0, -1):
            row[j] = max(row[j], best[j - 1]) + 1
            if row[j] > best[j]:
                best[j] = row[j]
        row[0] += 1
        best[0] = max(best[0], row[0])
    return max(best)
