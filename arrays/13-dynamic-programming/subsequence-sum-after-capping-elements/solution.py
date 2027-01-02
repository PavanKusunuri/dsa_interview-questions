def subsequence_sum_after_capping(nums: list[int], k: int) -> list[bool]:
    ordered = sorted(nums)
    n = len(nums)
    mask = (1 << k + 1) - 1
    reach, used, result = 1, 0, []
    for x in range(1, n + 1):
        while used < n and ordered[used] <= x:
            reach |= reach << ordered[used] & mask
            used += 1
        result.append(any(reach >> (k - j * x) & 1 for j in range(min(n - used, k // x) + 1)))
    return result
