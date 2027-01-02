def max_num_of_marked_indices(nums: list[int]) -> int:
    s = sorted(nums)
    i = 0
    for j in range((len(s) + 1) // 2, len(s)):
        if 2 * s[i] <= s[j]:
            i += 1
    return 2 * i
