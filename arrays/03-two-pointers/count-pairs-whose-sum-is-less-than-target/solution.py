def count_pairs(nums: list[int], target: int) -> int:
    s = sorted(nums)
    i, j, total = 0, len(s) - 1, 0
    while i < j:
        if s[i] + s[j] < target:
            total += j - i
            i += 1
        else:
            j -= 1
    return total
