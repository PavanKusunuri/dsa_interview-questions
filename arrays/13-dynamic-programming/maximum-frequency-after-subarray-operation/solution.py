def max_frequency(nums: list[int], k: int) -> int:
    total = nums.count(k)
    gain = {}
    floor = {}
    seen = best = 0
    for x in nums:
        if x == k:
            seen += 1
            continue
        current = max(gain.get(x, 0) - (seen - floor.get(x, 0)), 0) + 1
        gain[x] = current
        floor[x] = seen
        best = max(best, current)
    return total + best
