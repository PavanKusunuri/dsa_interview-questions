def longest_subarray(nums: list[int], k: int) -> int:
    best = 0
    for i in range(len(nums)):
        doubled = {0}
        total = 0
        for j in range(i, len(nums)):
            total += nums[j]
            doubled.add(2 * nums[j] % k)
            if total % k in doubled:
                best = max(best, j - i + 1)
    return best
